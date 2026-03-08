"use client";

import { useEffect, useState, useMemo } from 'react';
import { Header } from "@/components/Header";
import FilterSidebar from "@/components/FilterSidebar";
import { JobCard } from "@/components/JobCard";
import { JobCardSkeleton } from "@/components/JobCardSkeleton";
import { SortSelect } from "@/components/SortSelect";
import { Pagination } from "@/components/Pagination";
import { ExportButtons } from "@/components/ExportButtons";
import { ViewToggle, ViewMode } from "@/components/ViewToggle";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Search, SlidersHorizontal, AlertCircle } from "lucide-react";

import { useDarkMode } from "@/hooks/useDarkMode";
import { useJobFilters } from "@/hooks/useJobFilters";
import { usePagination } from "@/hooks/usePagination";
import { useInfiniteScroll } from "@/hooks/useInfiniteScroll";
import { Job } from "@/types/job";
import { JobCategory } from "@/types/filters";
import { UploadResume } from '@/components/UploadResume';

export default function Home() {
  const { isDarkMode, toggleDarkMode } = useDarkMode();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>("pagination");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Fetch all 300 jobs (30 pages) in parallel for smooth client-side filtering
  useEffect(() => {
    async function fetchAllJobs() {
      try {
        setLoading(true);
        // We know there are 30 pages based on earlier probe
        const totalPages = 30;
        const pagePromises = Array.from({ length: totalPages }, (_, i) => {
          const pageNum = i + 1;
          const url = `https://jsonfakery.com/jobs/paginated?page=${pageNum}`;

          return fetch(url)
            .then(async res => {
              if (!res.ok) {
                throw new Error(`Failed to fetch page ${pageNum}: ${res.status} ${res.statusText}`);
              }
              const contentType = res.headers.get("content-type");
              if (!contentType || !contentType.includes("application/json")) {
                const text = await res.text();
                console.error(`Page ${pageNum} returned non-JSON content:`, text.substring(0, 200));
                throw new Error(`Page ${pageNum} returned invalid content format (not JSON).`);
              }
              return res.json();
            })
            .catch(err => {
              console.error(`Error fetching page ${pageNum}:`, err);
              throw err;
            });
        });
        const results = await Promise.all(pagePromises);
        const allJobs: Job[] = results.flatMap(r => r.data || []);

        // Deduplicate jobs by ID as the API sometimes returns the same job across different pages
        const uniqueJobsMap = new Map<string, Job>();
        allJobs.forEach(job => {
          if (job?.id) {
            uniqueJobsMap.set(job.id, job);
          }
        });

        setJobs(Array.from(uniqueJobsMap.values()));
      } catch (err) {
        setError("Failed to fetch jobs. Please check your connection.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchAllJobs();
  }, []);

  const {
    filters,
    sortBy,
    searchInput,
    onSearchChange,
    updateFilter,
    setSortBy,
    clearFilters,
    removeFilter,
    filteredAndSortedJobs,
    activeFiltersCount,
  } = useJobFilters(jobs);

  const {
    currentPage,
    totalPages,
    goToPage,
    startIndex,
    endIndex,
  } = usePagination(filteredAndSortedJobs.length, 12);

  const {
    displayedCount,
    sentinelRef
  } = useInfiniteScroll(viewMode === "infinite", filteredAndSortedJobs.length);

  // Derived data for filters
  const locations = useMemo(() => Array.from(new Set(jobs.map(j => j.location).filter(Boolean))), [jobs]);
  const categories = useMemo(() => Array.from(new Set(jobs.map(j => j.job_category).filter(Boolean))) as JobCategory[], [jobs]);

  // Jobs to display based on view mode
  const displayedJobs = useMemo(() => {
    if (viewMode === "pagination") {
      return filteredAndSortedJobs.slice(startIndex, endIndex);
    }
    return filteredAndSortedJobs.slice(0, displayedCount);
  }, [viewMode, filteredAndSortedJobs, startIndex, endIndex, displayedCount]);


  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 transition-colors duration-300">
      <Header isDarkMode={isDarkMode} onToggleDarkMode={toggleDarkMode} />

      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">

          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-72 shrink-0">
            <div className="sticky top-24 rounded-2xl border bg-card shadow-sm overflow-hidden">
              <FilterSidebar
                filters={filters}
                onFilterChange={updateFilter}
                onClearFilters={clearFilters}
                onRemoveFilter={removeFilter}
                activeFiltersCount={activeFiltersCount}
                locations={locations}
                categories={categories}
              />
            </div>
          </aside>

          <div className="flex-1 space-y-6">
            {/* Toolbar */}
            <div className="flex flex-col gap-4">
              <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search titles, companies, or keywords..."
                    className="pl-10 h-11 bg-card rounded-xl border-zinc-200 dark:border-zinc-800"
                    value={searchInput}
                    onChange={(e) => onSearchChange(e.target.value)}
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Sheet>
                    <SheetTrigger asChild>
                      <Button variant="outline" className="lg:hidden h-11 px-4 gap-2 rounded-xl">
                        <SlidersHorizontal className="h-4 w-4" />
                        Filters
                        {activeFiltersCount > 0 && (
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground">
                            {activeFiltersCount}
                          </span>
                        )}
                      </Button>
                    </SheetTrigger>
                    <SheetContent side="left" className="p-0 w-80">
                      <FilterSidebar
                        filters={filters}
                        onFilterChange={updateFilter}
                        onClearFilters={clearFilters}
                        onRemoveFilter={removeFilter}
                        activeFiltersCount={activeFiltersCount}
                        locations={locations}
                        categories={categories}
                      />
                    </SheetContent>
                  </Sheet>
                  <ExportButtons filteredJobs={filteredAndSortedJobs} filters={filters} />
                </div>
              </div>

              <div className="flex items-center justify-between border-b pb-4">
                <div className="flex items-center gap-4">
                  <p className="text-sm font-medium text-muted-foreground">
                    <span className="text-foreground">{filteredAndSortedJobs.length}</span> jobs found
                  </p>
                  <ViewToggle mode={viewMode} onChange={setViewMode} />
                </div>
                <UploadResume />
                <SortSelect value={sortBy} onValueChange={setSortBy} />
              </div>
            </div>

            {/* Error State */}
            {error && (
              <div className="rounded-2xl border border-destructive/20 bg-destructive/5 p-8 text-center space-y-3">
                <AlertCircle className="h-10 w-10 text-destructive mx-auto" />
                <h3 className="font-bold text-lg">Error Loading Jobs</h3>
                <p className="text-muted-foreground max-w-md mx-auto">{error}</p>
                <Button onClick={() => window.location.reload()}>Try Again</Button>
              </div>
            )}

            {/* Empty State */}
            {!loading && !error && filteredAndSortedJobs.length === 0 && (
              <div className="rounded-2xl border border-dashed p-16 text-center space-y-4">
                <div className="h-20 w-20 bg-muted rounded-full flex items-center justify-center mx-auto">
                  <Search className="h-10 w-10 text-muted-foreground" />
                </div>
                <h3 className="font-bold text-xl">No jobs found</h3>
                <p className="text-muted-foreground max-w-xs mx-auto">
                  We couldn't find any jobs matching your current filters. Try adjusting your search or clearing filters.
                </p>
                <Button variant="outline" onClick={clearFilters}>Clear All Filters</Button>
              </div>
            )}

            {/* Job Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-6">
              {loading ? (
                Array.from({ length: 9 }).map((_, i) => <JobCardSkeleton key={i} />)
              ) : (
                displayedJobs.map((job) => <JobCard key={job.id} job={job} />)
              )}
            </div>

            {/* Footers */}
            {!loading && !error && filteredAndSortedJobs.length > 0 && (
              <>
                {viewMode === "pagination" ? (
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={goToPage}
                  />
                ) : (
                  <div ref={sentinelRef} className="h-20 flex items-center justify-center py-10">
                    {displayedJobs.length < filteredAndSortedJobs.length && (
                      <div className="flex items-center gap-2 text-muted-foreground animate-pulse">
                        <div className="h-2 w-2 rounded-full bg-primary" />
                        <div className="h-2 w-2 rounded-full bg-primary [animation-delay:0.2s]" />
                        <div className="h-2 w-2 rounded-full bg-primary [animation-delay:0.4s]" />
                        <span className="text-sm font-medium ml-2">Loading more jobs...</span>
                      </div>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </main>

    </div>
  );
}


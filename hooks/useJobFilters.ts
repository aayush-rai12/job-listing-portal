import { useState, useMemo, useEffect } from 'react';
import { Job } from '@/types/job';
import { Filters, SortBy } from '@/types/filters';
import { useDebounce } from './useDebounce';

const defaultFilters: Filters = {
  search: '',
  location: 'all',
  employmentTypes: [],
  category: 'all',
  remoteOnly: false,
  salaryRange: [0, 300000],
  minOpenings: 0,
  createdWithin: 'all',
};

export function useJobFilters(jobs: Job[]) {
  const [filters, setFilters] = useState<Filters>(defaultFilters);
  const [sortBy, setSortBy] = useState<SortBy>('newest');

  // Internal state for search input to allow immediate feedback while typing
  const [searchInput, setSearchInput] = useState(filters.search);
  const debouncedSearch = useDebounce(searchInput, 500);

  // Sync debounced search to filters
  useEffect(() => {
    setFilters(prev => ({ ...prev, search: debouncedSearch }));
  }, [debouncedSearch]);

  // Update search input immediately
  function onSearchChange(value: string) {
    setSearchInput(value);
  }

  function updateFilter<K extends keyof Filters>(key: K, value: Filters[K]) {
    console.log(`[useJobFilters] Updating filter ${key}:`, value);
    setFilters(prev => {
      const next = { ...prev, [key]: value };
      console.log(`[useJobFilters] Next state for ${key}:`, next[key]);
      return next;
    });
    // If updating search directly (e.g. from a clear), sync searchInput
    if (key === 'search') setSearchInput(value as string);
  }

  function clearFilters() {
    setFilters(defaultFilters);
    setSearchInput('');
  }

  function removeFilter(filterKey: keyof Filters, value?: any) {
    // console.log("test12");
    setFilters(prev => {
      if (filterKey === 'employmentTypes' && value !== undefined) {
        return {
          ...prev,
          employmentTypes: prev.employmentTypes.filter(t => t !== value),
        };
      }
      const newVal = defaultFilters[filterKey];
      if (filterKey === 'search') setSearchInput('');
      return { ...prev, [filterKey]: newVal };
    });
  }

  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (filters.search) count++;
    if (filters.location !== 'all') count++;
    if (filters.employmentTypes.length > 0) count++;
    if (filters.category !== 'all') count++;
    if (filters.remoteOnly) count++;
    if (filters.salaryRange[0] !== 0 || filters.salaryRange[1] !== 300000) count++;
    if (filters.minOpenings > 0) count++;
    if (filters.createdWithin !== 'all') count++;
    return count;
  }, [filters]);

  const filteredAndSortedJobs = useMemo(() => {
    let result = [...jobs];

    if (filters.search) {
      const q = filters.search.toLowerCase();
      result = result.filter(
        j =>
          j.title.toLowerCase().includes(q) ||
          j.company.toLowerCase().includes(q) ||
          j.description.toLowerCase().includes(q)
      );
    }

    if (filters.location !== 'all') {
      result = result.filter(j =>
        j.location.toLowerCase().includes(filters.location.toLowerCase())
      );
    }

    if (filters.employmentTypes.length > 0) {
      result = result.filter(j =>
        filters.employmentTypes.some(t => {
          const jobType = j.employment_type.toLowerCase();
          const filterType = t.toLowerCase();
          // Use includes for flexible matching (e.g. "Part-time" matches "Part-time Developer")
          return jobType.includes(filterType);
        })
      );
    }

    if (filters.category !== 'all') {
      result = result.filter(
        j => j.job_category.toLowerCase() === filters.category.toLowerCase()
      );
    }

    if (filters.remoteOnly) {
      result = result.filter(j => j.is_remote_work === 1);
    }

    result = result.filter(
      j =>
        j.salary_from >= filters.salaryRange[0] &&
        j.salary_from <= filters.salaryRange[1]
    );

    if (filters.minOpenings > 0) {
      result = result.filter(j => j.number_of_opening >= filters.minOpenings);
    }

    if (filters.createdWithin !== 'all') {
      const days = parseInt(filters.createdWithin);
      const cutoff = new Date();
      cutoff.setDate(cutoff.getDate() - days);
      result = result.filter(j => new Date(j.created_at) >= cutoff);
    }

    switch (sortBy) {
      case 'newest':
        result.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
        break;
      case 'oldest':
        result.sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime());
        break;
      case 'salary_asc':
        result.sort((a, b) => a.salary_from - b.salary_from);
        break;
      case 'salary_desc':
        result.sort((a, b) => b.salary_from - a.salary_from);
        break;
      case 'most_openings':
        result.sort((a, b) => b.number_of_opening - a.number_of_opening);
        break;
    }

    return result;
  }, [jobs, filters, sortBy]);

  return {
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
  };
}


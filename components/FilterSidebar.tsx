import { X } from 'lucide-react';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Checkbox } from './ui/checkbox';
import { Switch } from './ui/switch';
import { Slider } from './ui/slider';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Filters, EmploymentType, JobCategory } from '../types/filters';
import { ScrollArea } from './ui/scroll-area';

interface FilterSidebarProps {
  filters: Filters;
  onFilterChange: <K extends keyof Filters>(key: K, value: Filters[K]) => void;
  onClearFilters: () => void;
  onRemoveFilter: (filterKey: keyof Filters, value?: any) => void;
  activeFiltersCount: number;
  locations: string[];
  categories: JobCategory[];
}

const employmentTypes: EmploymentType[] = [
  'Full-time',
  'Part-time',
  'Contract',
  'Internship',
  'Freelance',
];

const FilterSidebar = ({
  filters,
  onFilterChange,
  onClearFilters,
  onRemoveFilter,
  activeFiltersCount,
  locations,
  categories,
}: FilterSidebarProps) => {
  const handleEmploymentTypeChange = (type: EmploymentType, checked: boolean) => {
    const updated = checked
      ? [...filters.employmentTypes, type]
      : filters.employmentTypes.filter(filtersType => filtersType !== type);
    onFilterChange('employmentTypes', updated);
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-semibold">Filters</h2>
            {activeFiltersCount > 0 && (
              <p className="text-sm text-muted-foreground">
                {activeFiltersCount} active
              </p>
            )}
          </div>
          {activeFiltersCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearFilters}
              className="h-8"
            >
              Clear All
            </Button>
          )}
        </div>
      </div>

      {/* Active Filters Summary */}
      {activeFiltersCount > 0 && (
        <div className="p-4 border-b">
          <p className="text-sm font-medium mb-2">Active Filters</p>
          <div className="flex flex-wrap gap-2">
            {filters.search && (
              <Badge variant="secondary" className="gap-1 px-1.5 py-0.5">
                Search: {filters.search}
                <button
                  type="button"
                  className="pointer-events-auto ml-1 -mr-1 rounded-sm hover:bg-muted/50 p-0.5 transition-colors cursor-pointer"
                  onClick={() => onRemoveFilter('search')}
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </Badge>
            )}
            {filters.location !== 'all' && (
              <Badge variant="secondary" className="gap-1 px-1.5 py-0.5">
                {filters.location}
                <button
                  type="button"
                  className="pointer-events-auto ml-1 -mr-1 rounded-sm hover:bg-muted/50 p-0.5 transition-colors cursor-pointer"
                  onClick={() => onRemoveFilter('location')}
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </Badge>
            )}
            {filters.employmentTypes.map(type => (
              <Badge key={type} variant="secondary" className="gap-1 px-1.5 py-0.5">
                {type}
                <button
                  type="button"
                  className="pointer-events-auto ml-1 -mr-1 rounded-sm hover:bg-muted/50 p-0.5 transition-colors cursor-pointer"
                  onClick={() => onRemoveFilter('employmentTypes', type)}
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </Badge>
            ))}
            {filters.category !== 'all' && (
              <Badge variant="secondary" className="gap-1 px-1.5 py-0.5">
                {filters.category}
                <button
                  type="button"
                  className="pointer-events-auto ml-1 -mr-1 rounded-sm hover:bg-muted/50 p-0.5 transition-colors"
                  onClick={() => onRemoveFilter('category')}
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </Badge>
            )}
            {filters.remoteOnly && (
              <Badge variant="secondary" className="gap-1 px-1.5 py-0.5">
                Remote Only
                <button
                  type="button"
                  className="pointer-events-auto ml-1 -mr-1 rounded-sm hover:bg-muted/50 p-0.5 transition-colors"
                  onClick={() => onRemoveFilter('remoteOnly')}
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </Badge>
            )}
            {(filters.salaryRange[0] !== 0 || filters.salaryRange[1] !== 300000) && (
              <Badge variant="secondary" className="gap-1 px-1.5 py-0.5">
                ${filters.salaryRange[0].toLocaleString()}-${filters.salaryRange[1].toLocaleString()}
                <button
                  type="button"
                  className="pointer-events-auto ml-1 -mr-1 rounded-sm hover:bg-muted/50 p-0.5 transition-colors"
                  onClick={() => onRemoveFilter('salaryRange')}
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </Badge>
            )}
            {filters.minOpenings > 0 && (
              <Badge variant="secondary" className="gap-1 px-1.5 py-0.5">
                Min {filters.minOpenings} openings
                <button
                  type="button"
                  className="pointer-events-auto ml-1 -mr-1 rounded-sm hover:bg-muted/50 p-0.5 transition-colors"
                  onClick={() => onRemoveFilter('minOpenings')}
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </Badge>
            )}
            {filters.createdWithin !== 'all' && (
              <Badge variant="secondary" className="gap-1 px-1.5 py-0.5">
                Last {filters.createdWithin} days
                <button
                  type="button"
                  className="pointer-events-auto ml-1 -mr-1 rounded-sm hover:bg-muted/50 p-0.5 transition-colors"
                  onClick={() => onRemoveFilter('createdWithin')}
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </Badge>
            )}
          </div>
        </div>
      )}

      {/* Filters */}
      <ScrollArea className="flex-1">
        <div className="p-4 space-y-6">
          {/* Location */}
          <div className="space-y-2">
            <Label>Location</Label>
            <Select
              value={filters.location}
              onValueChange={(value) => onFilterChange('location', value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Locations</SelectItem>
                {locations.map(location => (
                  <SelectItem key={location} value={location}>
                    {location}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Separator />

          {/* Employment Type */}
          <div className="space-y-3">
            <Label>Employment Type</Label>
            {employmentTypes.map(type => (
              <div key={type} className="flex items-center space-x-2">
                <Checkbox
                  id={type}
                  checked={filters.employmentTypes.includes(type)}
                  onCheckedChange={(checked) =>
                    handleEmploymentTypeChange(type, checked as boolean)
                  }
                />
                <label
                  htmlFor={type}
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                >
                  {type}
                </label>
              </div>
            ))}
          </div>

          <Separator />

          {/* Job Category */}
          <div className="space-y-2">
            <Label>Job Category</Label>
            <Select
              value={filters.category}
              onValueChange={(value) => onFilterChange('category', value as JobCategory | 'all')}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map(category => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Separator />

          {/* Remote Only */}
          <div className="flex items-center justify-between">
            <Label htmlFor="remote-only">Remote Only</Label>
            <Switch
              id="remote-only"
              checked={filters.remoteOnly}
              onCheckedChange={(checked) => onFilterChange('remoteOnly', checked)}
            />
          </div>

          <Separator />

          {/* Salary Range */}
          <div className="space-y-4">
            <Label>Salary Range</Label>
            <div className="space-y-2">
              <Slider
                value={filters.salaryRange}
                onValueChange={(value) => onFilterChange('salaryRange', value as [number, number])}
                min={0}
                max={300000}
                step={5000}
                className="w-full"
              />
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>${filters.salaryRange[0].toLocaleString()}</span>
                <span>${filters.salaryRange[1].toLocaleString()}</span>
              </div>
            </div>
          </div>

          <Separator />

          {/* Minimum Openings */}
          <div className="space-y-2">
            <Label htmlFor="min-openings">Minimum Openings</Label>
            <Input
              id="min-openings"
              type="number"
              min="0"
              value={filters.minOpenings}
              onChange={(e) => onFilterChange('minOpenings', parseInt(e.target.value) || 0)}
            />
          </div>

          <Separator />

          {/* Created Within */}
          <div className="space-y-2">
            <Label>Created Within</Label>
            <Select
              value={filters.createdWithin}
              onValueChange={(value) => onFilterChange('createdWithin', value as Filters['createdWithin'])}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select time range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Time</SelectItem>
                <SelectItem value="7">Last 7 Days</SelectItem>
                <SelectItem value="30">Last 30 Days</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </ScrollArea>
    </div>
  );
};

export default FilterSidebar;

export type EmploymentType =
  | 'Full-time'
  | 'Part-time'
  | 'Contract'
  | 'Internship'
  | 'Freelance';

export type JobCategory =
  | 'Engineering'
  | 'Design'
  | 'Marketing'
  | 'Sales'
  | 'Finance'
  | 'HR'
  | 'Operations'
  | 'Product'
  | 'Data'
  | 'Other';

export interface Filters {
  search: string;
  location: string;
  employmentTypes: EmploymentType[];
  category: JobCategory | 'all';
  remoteOnly: boolean;
  salaryRange: [number, number];
  minOpenings: number;
  createdWithin: 'all' | '7' | '30';
}

export type SortBy = 'newest' | 'oldest' | 'salary_asc' | 'salary_desc' | 'most_openings';

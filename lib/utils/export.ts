import { Job } from '@/types/job';
import { Filters } from '@/types/filters';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export function exportToCSV(jobs: Job[]) {
  const headers = [
    'Title',
    'Company',
    'Location',
    'Salary From',
    'Salary To',
    'Employment Type',
    'Job Category',
    'Remote',
    'Openings',
    'Created At',
  ];

  const csvContent = [
    headers.join(','),
    ...jobs.map((job) =>
      [
        `"${job.title}"`,
        `"${job.company}"`,
        `"${job.location}"`,
        job.salary_from,
        job.salary_to,
        `"${job.employment_type}"`,
        `"${job.job_category}"`,
        job.is_remote_work ? 'Yes' : 'No',
        job.number_of_opening,
        job.created_at,
      ].join(',')
    ),
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `jobs_export_${new Date().toISOString().split('T')[0]}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function exportToPDF(jobs: Job[], filters: Filters) {
  const doc = new jsPDF();
  const timestamp = new Date().toLocaleString();
  const pageWidth = doc.internal.pageSize.getWidth();

  // Title
  doc.setFontSize(22);
  doc.setTextColor(79, 70, 229); // Primary color
  doc.text(`Filtered Job Results: (${jobs.length})`, pageWidth / 2, 22, { align: 'center' });
  

  // Applied Filters Section Header
  doc.setFontSize(14);
  doc.setTextColor(40, 40, 40);
  doc.text('Applied Filters', pageWidth / 2, 32, { align: 'center' });
  

  doc.setFontSize(10);
  doc.setTextColor(100, 100, 100);
  let filterY = 40;
  const activeFilters = [];

  if (filters.search) activeFilters.push(`Search: ${filters.search}`);
  if (filters.location !== 'all') activeFilters.push(`Location: ${filters.location}`);
  if (filters.category !== 'all') activeFilters.push(`Category: ${filters.category}`);
  if (filters.employmentTypes.length > 0) activeFilters.push(`Employment: ${filters.employmentTypes.join(', ')}`);
  if (filters.remoteOnly) activeFilters.push('Remote: Only');
  if (filters.minOpenings > 0) activeFilters.push(`Min Openings: ${filters.minOpenings}`);
  if (filters.createdWithin !== 'all') activeFilters.push(`Posted: Within ${filters.createdWithin} days`);

  if (activeFilters.length === 0) {
    doc.text('No active filters', pageWidth / 2, filterY, { align: 'center' });
    filterY += 8;
  } else {
    // Center each row of filters
    for (let i = 0; i < activeFilters.length; i += 2) {
      const line = activeFilters.slice(i, i + 2).join('  |  ');
      doc.text(line, pageWidth / 2, filterY, { align: 'center' });
      filterY += 6;
    }
    filterY += 4;
  }

  // Table
  autoTable(doc, {
    startY: filterY,
    head: [['Title', 'Company', 'Location', 'Salary', 'Category']],
    body: jobs.map(job => [
      job.title,
      job.company,
      job.location,
      `$${job.salary_from.toLocaleString()} - $${job.salary_to.toLocaleString()}`,
      job.job_category
    ]),
    theme: 'striped',
    headStyles: { fillColor: [79, 70, 229] }, // Primary color
    styles: { fontSize: 8, cellPadding: 2 },
    columnStyles: {
      0: { cellWidth: 40 },
      1: { cellWidth: 35 },
      2: { cellWidth: 35 },
      3: { cellWidth: 40 },
      4: { cellWidth: 30 }
    }
  });

  // Footer
  const pageCount = (doc as any).internal.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(150, 150, 150);
    const pageSize = doc.internal.pageSize;
    const pageHeight = pageSize.height ? pageSize.height : pageSize.getHeight();
    doc.text(`Generated on: ${timestamp} | Total results: ${jobs.length} | Page ${i} of ${pageCount}`, 14, pageHeight - 10);
  }

  doc.save(`jobs_export_${new Date().toISOString().split('T')[0]}.pdf`);
}

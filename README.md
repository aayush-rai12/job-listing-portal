# Job Listing Portal

A modern, high-performance job listing portal built with **Next.js 16**, **Tailwind CSS 4**, and **shadcn/ui**. This application provides a seamless experience for searching, filtering, and managing job listings with support for multiple view modes and data export.

![Job Listing Portal](https://job-listing-portal-phi.vercel.app/)

## 🚀 Features

- **Advanced Search & Filtering**: Real-time debounced search for titles and companies. Filter by employment type (Full-time, Part-time, etc.), location, and job category.
- **Dual View Modes**: Toggle between standard **Pagination** (12 jobs per page) and **Infinite Scroll** for continuous browsing.
- **Smart Sorting**: Sort jobs by Newest, Salary (High to Low), or Application Deadline.
- **Data Export**: Export your filtered job lists directly to **CSV** or **PDF**.
- **Dark Mode Support**: Fully responsive UI with a premium dark mode implementation.
- **Optimized Performance**:
  - Parallel fetching of 300+ jobs for smooth client-side interactions.
  - Efficient deduplication of API data.
  - Skeleton loading states for a polished feel during initial load.
- **Responsive Design**: Mobile-first approach with a slide-out filter sheet for smaller screens.

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/) (based on Radix UI)
- **Icons**: [Lucide React](https://lucide.dev/)
- **State Management**: React Hooks (useState, useMemo, useEffect)
- **Export Libraries**: [jsPDF](https://github.com/parallax/jsPDF), [jspdf-autotable](https://github.com/simonbengtsson/jsPDF-AutoTable)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
-**DATA**: [FakeJobsData](https://jsonfakery.com/jobs)
## 📂 Project Structure

```text
├── app/                # Next.js App Router (pages and layouts)
├── components/         # Reusable UI components
│   ├── ui/             # shadcn/ui base components
│   ├── filters/        # Specialized filter elements
│   └── common/         # Shared utility components
├── hooks/              # Custom React hooks (filtering, dark mode, etc.)
├── lib/                # Utility functions and shared logic
├── types/              # TypeScript interfaces and types
└── public/             # Static assets
```

## 🏁 Getting Started

### Prerequisites

- Node.js
- npm

### Installation

1. **Clone the repository**:

   ```bash
   git clone https://github.com/aayush-rai12/job-listing-portal.git
   cd job-listing-portal
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Run the development server**:

   ```bash
   npm run dev
   ```

4. **Open the application**:
   Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

## 🧪 Development

- `npm run build`: Build the application for production.
- `npm run start`: Start the production server.
- `npm run lint`: Run ESLint for code quality checks.

---

Built with ❤️ by [Aayush Rai](https://github.com/aayush-rai12)

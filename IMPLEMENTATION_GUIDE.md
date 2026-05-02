# MessageMind Dashboard - Implementation Guide

## Quick Start

### 1. Install Dependencies
```bash
cd MessageMind
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

### 3. Open Browser
Navigate to `http://localhost:3000`

---

## Component Implementation Examples

### 1. Using DataTable Component

#### Basic Usage
```tsx
import { DataTable } from "@/components/DataTable";

export default function MyPage() {
  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
  ];

  const data = [
    { id: 1, name: 'Alice', email: 'alice@example.com' },
    { id: 2, name: 'Bob', email: 'bob@example.com' },
  ];

  return (
    <DataTable 
      columns={columns} 
      data={data}
      pageSize={10}
    />
  );
}
```

#### Advanced: Custom Rendering
```tsx
import { StatusBadge } from "@/components/StatusBadge";

const columns = [
  { 
    key: 'name', 
    label: 'Name',
    render: (value) => (
      <span className="text-blue-400 font-medium">{value}</span>
    )
  },
  {
    key: 'status',
    label: 'Status',
    render: (value) => <StatusBadge status={value} />
  },
  {
    key: 'score',
    label: 'Score',
    render: (value) => (
      <div className="flex items-center gap-2">
        <div className="w-16 h-1.5 bg-slate-700 rounded-full overflow-hidden">
          <div 
            className="h-full bg-indigo-500" 
            style={{ width: `${value}%` }}
          />
        </div>
        <span>{value}</span>
      </div>
    )
  }
];
```

#### With Sorting & Pagination
```tsx
<DataTable
  columns={columns}
  data={filteredData}
  pageSize={15}
  isLoading={false}
  onRowClick={(row) => {
    console.log('Clicked row:', row);
    // Navigate or open detail view
  }}
/>
```

---

### 2. Status Badge Examples

#### Simple Usage
```tsx
import { StatusBadge } from "@/components/StatusBadge";

export default function StatusExample() {
  return (
    <div className="space-y-2">
      <StatusBadge status="success" />
      <StatusBadge status="interest" />
      <StatusBadge status="follow-up" />
      <StatusBadge status="pending" />
      <StatusBadge status="unqualified" />
    </div>
  );
}
```

#### In a Table Row
```tsx
const renderStatus = (value: string) => {
  const statusMap = {
    'qualified': 'success',
    'interested': 'interest',
    'needs_contact': 'follow-up',
    'pending_review': 'pending',
    'not_qualified': 'unqualified'
  };
  
  return <StatusBadge status={statusMap[value]} />;
};
```

---

### 3. AI Panel Integration

#### Basic Toggle
```tsx
"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import { AIPanel } from "@/components/AIPanel";

export default function MyPage() {
  const [isAiOpen, setIsAiOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsAiOpen(true)}
        className="flex items-center gap-2 px-4 py-2 bg-indigo-600 rounded-lg text-white hover:bg-indigo-500"
      >
        <Sparkles className="w-4 h-4" />
        Open AI Assistant
      </button>

      <AIPanel isOpen={isAiOpen} onClose={() => setIsAiOpen(false)} />
    </>
  );
}
```

#### With Data Context
```tsx
// Pass contextual data to AI (extend AIPanel props)
<AIPanel 
  isOpen={isAiOpen} 
  onClose={() => setIsAiOpen(false)}
  context={{
    currentDataset: 'marketing_campaign',
    selectedRows: selectedRows,
    filters: activeFilters
  }}
/>
```

---

### 4. Search & Filter Implementation

```tsx
"use client";

import { useState } from "react";
import { Search, Filter } from "lucide-react";
import { DataTable } from "@/components/DataTable";

export default function DataExplorer() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({});

  const filteredData = data.filter(row => {
    // Search filter
    const matchesSearch = !searchQuery || 
      Object.values(row).some(val => 
        String(val).toLowerCase().includes(searchQuery.toLowerCase())
      );

    // Status filter
    const matchesStatus = !filters.status || row.status === filters.status;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="relative flex-1 max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
        <input
          type="text"
          placeholder="Search..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-slate-900/50 border border-slate-700 rounded-lg pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
        />
      </div>

      {/* Table */}
      <DataTable columns={columns} data={filteredData} />
    </div>
  );
}
```

---

### 5. Custom Page Layout

```tsx
"use client";

import { useState } from "react";
import { Download, Upload, Plus, Filter, Search } from "lucide-react";
import { DataTable } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";

export default function CustomDashboard() {
  const [searchQuery, setSearchQuery] = useState("");

  const columns = [
    { 
      key: 'name', 
      label: 'Name',
      render: (value) => <span className="text-blue-400 cursor-pointer">{value}</span>
    },
    { 
      key: 'status', 
      label: 'Status',
      render: (value) => <StatusBadge status={value} />
    },
    { key: 'company', label: 'Company' },
    { key: 'email', label: 'Email' },
  ];

  const data = [
    { name: 'Alice', status: 'success', company: 'Acme', email: 'alice@acme.com' },
    // ... more data
  ];

  const filteredData = data.filter(row => 
    Object.values(row).some(val =>
      String(val).toLowerCase().includes(searchQuery.toLowerCase())
    )
  );

  return (
    <div className="h-full flex flex-col space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Custom Dashboard</h1>
          <p className="text-sm text-slate-400 mt-1">Manage your data efficiently</p>
        </div>

        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-700 bg-slate-800/50 text-sm font-medium text-slate-300 hover:bg-slate-700/70 transition-colors">
            <Download className="w-4 h-4" />
            Export
          </button>
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-indigo-600 text-sm font-medium text-white hover:bg-indigo-500 transition-colors">
            <Plus className="w-4 h-4" />
            Add New
          </button>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-900/50 border border-slate-700 rounded-lg pl-10 pr-4 py-2.5 text-sm text-white"
          />
        </div>

        <button className="flex items-center gap-2 px-3 py-2.5 rounded-lg border border-slate-700 bg-slate-800/50 text-sm font-medium text-slate-300 hover:bg-slate-700/70">
          <Filter className="w-4 h-4" />
          Filters
        </button>
      </div>

      {/* Table */}
      <DataTable
        columns={columns}
        data={filteredData}
        pageSize={15}
      />
    </div>
  );
}
```

---

### 6. Styling Custom Components

#### Using Tailwind Classes
```tsx
// Button variants
const button = {
  primary: "px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-500",
  secondary: "px-4 py-2 bg-slate-800 text-slate-300 rounded-lg hover:bg-slate-700",
  ghost: "px-4 py-2 text-slate-300 hover:text-white hover:bg-slate-800/50",
};

// Card styling
const card = "bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 rounded-xl p-6";

// Text styling
const heading = "text-2xl font-bold text-white tracking-tight";
const subtext = "text-sm text-slate-400 mt-1";
```

#### Custom CSS Classes
```css
/* In globals.css */
.card-modern {
  @apply bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 rounded-xl shadow-lg;
}

.badge-status {
  @apply inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold border;
}

.button-glass {
  @apply px-4 py-2 rounded-lg border border-slate-700/50 bg-slate-800/30 backdrop-blur-sm text-slate-300 hover:bg-slate-700/50 transition-colors;
}
```

---

### 7. Data Processing Pipeline

```tsx
// lib/data-processor.ts
export interface ProcessedUser {
  name: string;
  status: string;
  company: string;
  email: string;
  engagement_score: number;
  segment: string;
  [key: string]: any;
}

export function processDataset(rawData: any[]): ProcessedUser[] {
  return rawData.map(row => ({
    ...row,
    engagement_score: calculateEngagement(row),
    status: determineStatus(row),
    segment: classifySegment(row),
  }));
}

function calculateEngagement(row: any): number {
  // Custom logic
  return Math.min(100, Math.max(0, someCalculation(row)));
}

function determineStatus(row: any): string {
  // Map raw status to display status
  const statusMap: Record<string, string> = {
    'qual': 'success',
    'int': 'interest',
    'nq': 'unqualified',
  };
  return statusMap[row.raw_status] || 'pending';
}

function classifySegment(row: any): string {
  // Segment classification logic
  return row.value > 50000 ? 'High Value' : 'Medium';
}
```

---

### 8. API Integration

```tsx
// Example: Fetch data from backend
"use client";

import { useEffect, useState } from "react";
import { DataTable } from "@/components/DataTable";

export default function ApiDataPage() {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/data')
      .then(res => res.json())
      .then(data => {
        setData(data);
        setIsLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setIsLoading(false);
      });
  }, []);

  if (error) return <div className="text-red-400">Error: {error}</div>;

  return (
    <DataTable
      columns={columns}
      data={data}
      isLoading={isLoading}
    />
  );
}
```

---

### 9. Mobile Responsiveness

```tsx
// Hide/show elements based on screen size
<div className="flex items-center gap-3">
  {/* Always visible */}
  <button className="px-3 py-2 bg-indigo-600 rounded-lg">
    Action
  </button>

  {/* Hidden on small screens */}
  <input 
    type="text" 
    placeholder="Search..."
    className="hidden md:block flex-1 max-w-sm ..."
  />

  {/* Hidden on large screens */}
  <button className="lg:hidden px-3 py-2 bg-slate-800 rounded-lg">
    🔍
  </button>
</div>
```

---

### 10. Performance Tips

```tsx
// Use React.memo for table cells
const TableCell = React.memo(({ value, render }) => {
  return render ? render(value) : value;
});

// Virtualize long lists
import { useCallback } from "react";

const [visibleRange, setVisibleRange] = useState({ start: 0, end: 50 });

const onScroll = useCallback((e) => {
  const scrollTop = e.target.scrollTop;
  const itemHeight = 48;
  const start = Math.floor(scrollTop / itemHeight);
  setVisibleRange({
    start,
    end: start + 50
  });
}, []);

// Lazy load images
<img 
  src="..." 
  loading="lazy" 
  alt="..."
/>
```

---

## Common Patterns

### Pattern 1: Search + Filter + Sort
```tsx
const filtered = data
  .filter(row => row.name.includes(search))
  .filter(row => !statusFilter || row.status === statusFilter)
  .sort((a, b) => {
    if (sortKey === 'name') return a.name.localeCompare(b.name);
    if (sortKey === 'score') return a.score - b.score;
    return 0;
  });
```

### Pattern 2: Pagination
```tsx
const pageSize = 10;
const totalPages = Math.ceil(data.length / pageSize);
const paginatedData = data.slice(
  (currentPage - 1) * pageSize,
  currentPage * pageSize
);
```

### Pattern 3: Loading States
```tsx
{isLoading ? (
  <div className="flex justify-center">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500" />
  </div>
) : (
  <DataTable columns={columns} data={data} />
)}
```

---

## File Organization

```
MessageMind/
├── app/
│   ├── api/               # API routes
│   ├── dashboard/         # Dashboard pages
│   ├── users/             # User pages
│   ├── campaigns/         # Campaign pages
│   ├── decisions/         # Decision pages
│   ├── scenarios/         # Scenario pages
│   ├── compliance/        # Compliance pages
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Data Explorer
│   └── globals.css        # Global styles
├── components/
│   ├── Topbar.tsx
│   ├── Sidebar.tsx
│   ├── DataTable.tsx
│   ├── StatusBadge.tsx
│   ├── AIPanel.tsx
│   └── common/            # Reusable UI components
├── lib/
│   ├── data-processor.ts
│   ├── supabase.ts
│   └── utils.ts
├── public/
│   └── demo-data.csv
└── docs/
    ├── UI_DESIGN_DOCUMENTATION.md
    ├── COMPONENT_SHOWCASE.md
    └── IMPLEMENTATION_GUIDE.md
```

---

## Next Steps

1. **Connect Backend**: Replace demo data with real API calls
2. **Add More Pages**: Build out dashboard, campaigns, users pages
3. **Implement Auth**: Add user authentication
4. **Enhance AI**: Integrate actual AI/LLM for assistant
5. **Database**: Connect to Supabase or your database
6. **Real-time**: Add WebSocket for live updates

---

## Troubleshooting

### Components not showing?
- Check imports: `import { DataTable } from "@/components/DataTable"`
- Verify file paths
- Restart dev server: `npm run dev`

### Styles not applying?
- Check Tailwind config in `tailwind.config.ts`
- Ensure classes are in content paths
- Clear build: `rm -rf .next && npm run dev`

### TypeScript errors?
- Run: `npm run type-check`
- Check imports and types
- Verify component props interface

---

## Resources

- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Lucide Icons](https://lucide.dev)

---

**Happy building! 🚀**

# MessageMind Dashboard UI Documentation

## Overview

A modern, data-first business analytics dashboard UI inspired by NocoBase and Airtable. Built with Next.js, React, and Tailwind CSS, designed specifically for business analysts working with real datasets.

---

## 🎨 Design System

### Color Palette
- **Primary**: Indigo (`#4f46e5`) - CTA buttons, highlights
- **Background**: Dark slate (`#0f172a`) - Main background
- **Surface**: Slate 900 with transparency (`bg-slate-900/60`) - Cards, panels
- **Text**: Light slate (`text-slate-300` to `text-white`)
- **Accents**: 
  - Green/Emerald: Success status
  - Purple: Interest/Engagement
  - Orange/Amber: Follow-up
  - Red: Critical/Unqualified
  - Yellow: Pending

### Typography
- **Font**: Inter (system font)
- **Headings**: Bold, generous tracking
- **Body**: Regular, clear hierarchy
- **Monospace**: For data values

### Components & Spacing
- **Border radius**: `rounded-lg` (8px) standard, `rounded-xl` (12px) for panels
- **Padding**: Consistent 4px grid
- **Shadows**: Soft, subtle shadows with `shadow-lg shadow-indigo-500/20` for accents
- **Transitions**: 200ms smooth transitions

---

## 🧩 Layout Architecture

### 3-Part Layout
1. **Topbar (h-16)**: Global navigation, search, AI assistant toggle
2. **Sidebar (w-64)**: Vertical navigation with icons
3. **Main Content**: Flexible, scrollable content area with floating AI panel

### Z-Index Layers
- `z-10`: Main content
- `z-30`: Topbar
- `z-40`: AI Panel (floats over everything)

---

## 📦 Components

### 1. **DataTable** (`components/DataTable.tsx`)
Airtable-like table with:
- **Sorting**: Click column headers to sort (asc/desc)
- **Pagination**: Configurable page size with navigation
- **Search**: Integrated search support
- **Custom Rendering**: Per-column render functions
- **Loading States**: Animated spinner
- **Empty States**: Informative message with icon

**Features:**
```tsx
<DataTable
  columns={[
    { key: 'name', label: 'Name', sortable: true },
    { key: 'email', label: 'Email' }
  ]}
  data={rows}
  pageSize={15}
/>
```

### 2. **StatusBadge** (`components/StatusBadge.tsx`)
Colored pill badges with:
- Status types: Success, Interest, Follow-up, Unqualified, Pending
- Dot indicator + colored background
- Responsive text transformation

**Usage:**
```tsx
<StatusBadge status="success" />
<StatusBadge status="follow-up" />
```

### 3. **AIPanel** (`components/AIPanel.tsx`)
Floating AI assistant with:
- **Vera** (active): Research Analyst
- **Lexi**: Translator
- **Cole**: Assistant
- **Dex**: Data Organizer
- **Emil**: Email Assistant
- **Viz**: Insights Analyst

**Features:**
- Glassmorphism design
- Message history
- Agent selector (2-column grid)
- Chat input with send button
- Smooth slide-in/out animation

### 4. **Topbar** (`components/Topbar.tsx`)
Top navigation with:
- Logo + branding
- Main nav items: CRM, Projects, Data Intake, Analytics
- Search bar
- AI Assistant toggle button
- Notification icon (with badge)
- Settings icon
- User avatar

### 5. **Sidebar** (`components/Sidebar.tsx`)
Left navigation with:
- Logo + branding
- Navigation items with icons:
  - Dashboard
  - Data Explorer (active state example)
  - User Insights
  - Campaign Analysis
  - Decision Panel
  - Scenarios
  - Compliance
- User profile section at bottom
- Active state highlighting

---

## 📊 Page Components

### Data Explorer Page (`app/page.tsx`)
**Features:**
- Dynamic column detection from data
- Search across all fields
- Raw/Processed data modes
- Export/Import buttons
- Add Data button
- Filter button
- Table with sorting & pagination

**Cell Rendering:**
- **Name columns**: Blue, clickable text
- **Status columns**: Status badges
- **Engagement score**: Progress bar with color coding
- **Email**: Truncated with hover
- **Default**: Plain text with slate color

---

## 🎯 UI Patterns & Best Practices

### 1. **Data-First Design**
- Tables are the hero component
- Minimal chrome, maximum data visibility
- Inline actions preferred
- Status indicators at a glance

### 2. **Glassmorphism**
```css
.glass-panel {
  @apply bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 rounded-xl;
}
```
- Subtle blur effect
- Semi-transparent backgrounds
- Soft borders
- Creates depth without clutter

### 3. **Hover States**
- Buttons: Opacity change + color shift
- Table rows: `bg-slate-800/40` background
- Links: Color transition
- All with 200ms smooth transition

### 4. **Status Badges** (Color System)
```tsx
Success    → Emerald green with dot
Interest   → Purple/indigo
Follow-up  → Amber/orange
Unqualified→ Red
Pending    → Yellow
```

### 5. **Interactive Elements**
- **Buttons**: Clear affordance with shadows
- **Inputs**: Dark background, blue focus ring
- **Icons**: Consistent Lucide icons
- **Spacing**: Generous, breathing room

---

## 🚀 Responsive Behavior

### Breakpoints
- **Hidden on mobile**: Top nav items (hidden lg:flex)
- **Sidebar**: Always visible on desktop
- **Search bar**: Hidden on mobile (hidden md:flex)
- **Table**: Full-width, horizontal scroll on small screens

---

## 🔄 State Management

### Component States
```tsx
// DataTable
- isLoading: boolean
- currentPage: number
- sortConfig: { key, direction }
- filteredData: array

// DataExplorer
- dataMode: "raw" | "processed"
- searchQuery: string
- columns: Column[]

// Topbar
- isAiOpen: boolean

// AIPanel
- selectedAgent: string
- messages: array
- inputValue: string
```

---

## 📝 Customization Guide

### Adding a New Status Badge Type
```tsx
// In StatusBadge.tsx, add to statusConfig:
custom: {
  bg: "bg-cyan-500/10",
  border: "border-cyan-500/30",
  text: "text-cyan-300",
  dot: "bg-cyan-500",
}
```

### Custom Column Rendering
```tsx
{
  key: 'custom_field',
  label: 'Custom',
  render: (value) => (
    <div className="flex items-center gap-2">
      <CustomIcon />
      {value}
    </div>
  )
}
```

### Adding New Top Nav Items
```tsx
// In Topbar.tsx, add to topNavItems:
{ name: "Reports", href: "/reports" }
```

### Adding New Sidebar Items
```tsx
// In Sidebar.tsx, add to navigation:
{ 
  name: "Analytics", 
  href: "/analytics", 
  icon: ChartBarIcon 
}
```

---

## 🎪 Design Features

### ✨ Glassmorphism
- Semi-transparent backgrounds with backdrop blur
- Subtle borders with slate colors
- Creates premium, modern look
- Works on all modern browsers

### 🎨 Color Consistency
- Indigo for primary actions
- Slate palette for neutrals
- Semantic colors for status
- High contrast for accessibility

### ⚡ Performance
- Lazy loading with skeleton states
- Optimized table rendering with React
- CSS transitions (hardware accelerated)
- Minimal animations for snappy feel

### ♿ Accessibility
- Semantic HTML structure
- ARIA labels on interactive elements
- Keyboard navigation support
- Sufficient color contrast

---

## 🛠️ Technical Stack

- **Framework**: Next.js 14+ (App Router)
- **Styling**: Tailwind CSS 3+
- **Icons**: Lucide React
- **Data Parsing**: PapaParse
- **Components**: React 18+ (Functional)
- **Language**: TypeScript

---

## 📂 File Structure

```
MessageMind/
├── app/
│   ├── globals.css           # Global styles & utilities
│   ├── layout.tsx            # Root layout
│   ├── page.tsx              # Data Explorer page
│   └── api/                  # API routes
├── components/
│   ├── Topbar.tsx            # Top navigation
│   ├── Sidebar.tsx           # Left navigation
│   ├── DataTable.tsx         # Reusable table
│   ├── StatusBadge.tsx       # Status badge
│   └── AIPanel.tsx           # AI assistant panel
├── lib/
│   ├── data-processor.ts     # Data transformation
│   ├── supabase.ts           # Database client
│   └── utils.ts              # Utility functions
└── public/
    └── demo-data.csv         # Sample dataset
```

---

## 🚀 Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000)

---

## 📖 Component Usage Examples

### Using DataTable
```tsx
<DataTable
  columns={[
    { key: 'id', label: 'ID' },
    { key: 'name', label: 'Name', sortable: true },
    { 
      key: 'status', 
      label: 'Status',
      render: (value) => <StatusBadge status={value} />
    }
  ]}
  data={data}
  pageSize={20}
  onRowClick={(row) => console.log(row)}
/>
```

### Using StatusBadge
```tsx
<StatusBadge status="success" />
<StatusBadge status="pending" className="mb-2" />
```

### Opening AI Panel
```tsx
const [isAiOpen, setIsAiOpen] = useState(false);

<button onClick={() => setIsAiOpen(true)}>
  Open AI
</button>

<AIPanel isOpen={isAiOpen} onClose={() => setIsAiOpen(false)} />
```

---

## 🎯 Design Philosophy

> "Data is beautiful. Make it shine."

This dashboard prioritizes:
1. **Data visibility** - Everything serves the table
2. **Minimal chrome** - No unnecessary UI elements
3. **Clear hierarchy** - Focus guides the eye
4. **Professional polish** - Details matter
5. **Usability** - Intuitive interactions
6. **Performance** - Snappy, responsive
7. **Accessibility** - Inclusive design

---

## 📞 Support & Customization

For custom features or modifications, consider:
- Creating new component variants
- Extending the status badge colors
- Adding custom table filters
- Integrating with backend APIs
- Customizing the AI agent list

---

**Built with ❤️ for data-driven decision makers**

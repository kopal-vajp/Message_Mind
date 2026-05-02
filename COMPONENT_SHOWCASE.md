# MessageMind UI Component Showcase

## 🎨 Visual Component Guide

This file serves as a reference for all UI components and their visual states.

---

## 1. Top Navigation Bar

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  [Logo] MessageMind    CRM  Projects  Data Intake  Analytics    🔍  🤖  🔔  ⚙️  BA │
└─────────────────────────────────────────────────────────────────────────────┘
```

**Components:**
- **Logo**: Indigo gradient icon + text
- **Nav Items**: Light gray, hover → lighter
- **Search**: Input field (hidden on mobile)
- **AI Button**: Indigo with shadow, toggles panel
- **Icons**: Bell (with red dot), Settings
- **Avatar**: Gradient circle with initials

**Behavior:**
- Sticky at top (z-30)
- AI Panel floats on click
- Search is active field
- Icons are clickable

---

## 2. Left Sidebar

```
┌──────────────────────┐
│ [Logo] MessageMind   │
├──────────────────────┤
│ ANALYTICS & INT...   │
│ 📊 Dashboard         │
│ 🗂️  Data Explorer    │ ← Active (blue highlight)
│ 👥 User Insights     │
│ 📢 Campaign Analysis │
│ 🧠 Decision Panel    │
│ 📈 Scenarios         │
│ 🛡️  Compliance       │
├──────────────────────┤
│ 👤 BA               │
│    Business Analyst  │
│    Pro Workspace    │
└──────────────────────┘
```

**Features:**
- Fixed width (w-64)
- Dark glass effect
- Icons on left
- Active state: Soft blue/indigo background
- Hover: Subtle background change
- User profile at bottom

---

## 3. Main Content Area

### Header Section
```
┌─────────────────────────────────────────────────────────────────┐
│ Data Explorer                    [Export] [Import] [+ Add Data] │
│ Analyze, filter, and interact...                                │
└─────────────────────────────────────────────────────────────────┘
```

### Toolbar Section
```
┌─────────────────────────────────────────────────────────────────┐
│ 🔍 Search... [⚙️ Filters]        [Raw Data] [✓ Processed]      │
└─────────────────────────────────────────────────────────────────┘
```

---

## 4. Data Table (Core Component)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ Name↕          Status         Company      Email              Engagement↕  │
├─────────────────────────────────────────────────────────────────────────────┤
│ John Smith     🟢 Success     Acme Co.     john@...           ▓▓▓▓░░ 75   │
│ Sarah Lee      🟣 Interest    TechFlow    sarah@...           ▓▓░░░░ 45   │
│ Mike Johnson   🟠 Follow-up   Global Inc. mike@...            ▓░░░░░ 20   │
│ Emma Davis     🟡 Pending     Future Ltd. emma@...            ▓▓▓░░░ 60   │
│ Alex Brown     🔴 Unqualified NewCo       alex@...            ▓░░░░░ 10   │
├─────────────────────────────────────────────────────────────────────────────┤
│ Showing 1-5 of 42 records                     [<] [1] [2] [3] [>]         │
└─────────────────────────────────────────────────────────────────────────────┘
```

**Features:**
- **Name**: Blue clickable text (hover: lighter blue)
- **Status**: Color-coded pill badges with dot indicator
- **Engagement**: Visual progress bar with score
- **Row hover**: Subtle background change
- **Sorting**: Click column header to sort (arrow indicator)
- **Pagination**: Page numbers, prev/next buttons

---

## 5. Status Badges

### All Badge Types

| Status       | Color    | Appearance                    |
|-------------|----------|-------------------------------|
| 🟢 Success  | Emerald  | `● Success` (green pill)      |
| 🟣 Interest | Purple   | `● Interest` (purple pill)    |
| 🟠 Follow-up| Amber    | `● Follow-up` (orange pill)   |
| 🟡 Pending  | Yellow   | `● Pending` (yellow pill)     |
| 🔴 Unqualified | Red  | `● Unqualified` (red pill)    |

**Styling:**
```
Background: Color/10 opacity
Border: Color/30 opacity
Text: Color/300 brightness
Dot: Full color
Padding: px-3 py-1.5
Border radius: rounded-full
```

---

## 6. AI Panel (Floating Assistant)

```
┌────────────────────────────────────┐
│ 🔬 Vera        Research Analyst ✕  │
├────────────────────────────────────┤
│                                    │
│ "Hello! I'm Vera, your Research   │
│  Analyst. I can help you find     │
│  insights from your data."        │
│                                    │
│ [Your question here...]           │
│                                    │
├────────────────────────────────────┤
│ AVAILABLE AGENTS                  │
│ ┌──────────────┬──────────────┐   │
│ │ 🌐 Lexi      │ 👨‍💼 Cole     │   │
│ │ Translator   │ Assistant    │   │
│ ├──────────────┼──────────────┤   │
│ │ 📊 Dex       │ 📧 Emil      │   │
│ │ Organizer    │ Email Asst.  │   │
│ ├──────────────┼──────────────┤   │
│ │ 📈 Viz       │              │   │
│ │ Insights     │              │   │
│ └──────────────┴──────────────┘   │
├────────────────────────────────────┤
│ [Ask a question...] [→]            │
└────────────────────────────────────┘
```

**Features:**
- Slides in from right (z-40)
- Current agent highlighted at top
- Agent selector (2-column grid)
- Message history with timestamps
- Chat input with send button
- Glassmorphism background

---

## 7. Button States

### Primary Button (Action)
```
┌─────────────────────┐  ┌─────────────────────┐
│ + Add Data          │  │ + Add Data          │
│ (Default: Indigo)   │  │ (Hover: Darker)     │
└─────────────────────┘  └─────────────────────┘
```

### Secondary Button (Option)
```
┌─────────────────────┐  ┌─────────────────────┐
│ [↓] Export          │  │ [↓] Export          │
│ (Default: Dark)     │  │ (Hover: Lighter)    │
└─────────────────────┘  └─────────────────────┘
```

### Icon Button (Toggle)
```
Default    Hover     Active
  🔔         🔔        🔔
 -badge-  -glow-   -highlight-
```

---

## 8. Input Fields

### Search Input
```
🔍 Search across all fields...
├─ Background: Dark slate with low opacity
├─ Border: Slate gray
├─ Focus: Blue border + blue ring
└─ Placeholder: Light gray text
```

### Text Input (Generic)
```
[                    ]
├─ Similar styling to search
├─ Works within forms
└─ Focus state: Clear feedback
```

---

## 9. Interactive States

### Table Row States
```
Normal:    │ Regular row background │
Hover:     │ Slightly lighter bg    │ ← bg-slate-800/40
Active:    │ Selected row highlight │
Clicked:   │ Opens detail panel     │
```

### Navigation Links
```
Default:   CRM                      (gray)
Hover:     CRM                      (lighter gray)
Active:    CRM                      (white/highlighted)
```

---

## 10. Loading & Empty States

### Loading State
```
        ⟲ (spinning)
     Loading data...
```

### Empty State
```
      📊 (faded)
  No data available
```

---

## 11. Color Reference

### Status Colors
- **Success**: `emerald-500`
- **Interest**: `purple-500`
- **Follow-up**: `amber-500`
- **Pending**: `yellow-500`
- **Unqualified**: `red-500`

### Base Colors
- **Primary**: `indigo-600`
- **Background**: `slate-900`
- **Surface**: `slate-800`
- **Text**: `slate-300` (regular), `slate-200` (hover)
- **Subtle**: `slate-500`

---

## 12. Spacing & Sizing

| Element           | Size      | Notes                |
|------------------|-----------|----------------------|
| Topbar height    | h-16      | 64px                 |
| Sidebar width    | w-64      | 256px                |
| Button padding   | px-3 py-2 | Comfortable spacing  |
| Cell padding     | px-6 py-4 | Table padding        |
| Border radius    | rounded-lg| 8px default          |
| Panel radius     | rounded-xl| 12px for cards       |

---

## 13. Animations

### Transitions
```
Standard: transition-all duration-200 ease-out
Button:   active:scale-95 (click feedback)
Hover:    Smooth color/opacity change
```

### Keyframe Animations
- **fadeIn**: 300ms opacity + slide
- **slideInRight**: 300ms from right with opacity
- **pulse-soft**: Gentle 3s breathing effect
- **skeleton**: Shimmer loading animation

---

## 14. Responsive Breakpoints

| Feature             | Mobile | Tablet | Desktop |
|--------------------|--------|--------|---------|
| Sidebar            | Hidden | Visible| Visible |
| Top nav items      | Hidden | Hidden | Visible |
| Search bar         | Hidden | Visible| Visible |
| Table              | Scroll | Normal | Normal  |
| AI panel width     | Full   | 380px  | 380px   |

---

## 15. Component Hierarchy

```
Layout
├── Topbar
│   ├── Logo
│   ├── Nav Items
│   ├── Search
│   └── AIPanel (floating)
├── Sidebar
│   ├── Branding
│   ├── Nav Items
│   └── User Profile
└── Main Content
    ├── Page Header
    ├── Toolbar
    └── DataTable
        ├── Table Header
        ├── Table Body
        ├── Table Rows (with StatusBadge)
        └── Pagination
```

---

## 16. Real-World Example

### Data Explorer in Action
```
┌────────────────────────────────────────────────────┐
│ Data Explorer                [Export][Import][+Add]│
│ Analyze, filter, interact...                       │
├────────────────────────────────────────────────────┤
│ 🔍 Search...  [Filters]      [Raw] [✓ Processed]  │
├────────────────────────────────────────────────────┤
│ Name             Status        Company    Email   │
├────────────────────────────────────────────────────┤
│ Alice Johnson    🟢 Success    Acme Inc.  alice@  │
│ Bob Smith        🟣 Interest   TechCorp   bob@    │
│ Carol White      🟠 Follow-up  Global IT  carol@  │
├────────────────────────────────────────────────────┤
│ Showing 1-3 of 42    [< 1 2 3 >]                  │
└────────────────────────────────────────────────────┘

┌──────────────────────────────┐
│ 🔬 Vera                   ✕  │
│ Research Analyst             │
├──────────────────────────────┤
│ "Alice is your best       │
│  prospect. High engagement   │
│  score of 92."              │
│                             │
│ "Bob shows interest but   │
│  needs follow-up."          │
├──────────────────────────────┤
│ AGENTS (6 available)        │
│ [🌐 Lexi][👨‍💼 Cole]        │
│ [📊 Dex ][📧 Emil ]        │
│ [📈 Viz ][ ]               │
├──────────────────────────────┤
│ [Ask a question...] [→]     │
└──────────────────────────────┘
```

---

## 17. Typography Sizes

| Element        | Size     | Weight | Color             |
|---------------|----------|--------|-------------------|
| Page title    | text-3xl | bold   | white             |
| Section title | text-2xl | bold   | white             |
| Body text     | text-base| regular| slate-300        |
| Table header  | text-xs  | semibold| slate-400        |
| Table cell    | text-sm  | regular| slate-300        |
| Badge text    | text-xs  | semibold| status color    |
| Helper text   | text-sm  | regular| slate-400        |

---

## Summary

This dashboard represents a **modern, data-first design** that prioritizes:
1. ✨ **Visual clarity** - Everything has clear purpose
2. 📊 **Data focus** - Tables are the hero
3. ⚡ **Performance** - Smooth, responsive interactions
4. 🎨 **Polish** - Professional, refined details
5. ♿ **Accessibility** - Clear hierarchy and contrast
6. 🤖 **Intelligence** - AI assistance built-in

**The UI feels like a real SaaS product** — modern, professional, and built for serious data work.

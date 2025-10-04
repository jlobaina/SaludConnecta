# Design Guidelines: Sistema de Gestión de Expedientes de Expropiación - MOPC

## Design Approach: Carbon Design System
**Rationale:** This government enterprise application requires a robust, data-focused design system that prioritizes clarity, efficiency, and professional aesthetics. Carbon Design System provides the structured framework needed for complex workflows, form-heavy interactions, and institutional credibility.

---

## Color Palette

### Light Mode
- **Primary (Institutional Blue):** 214 85% 35% - Deep governmental blue for headers, primary actions, and key UI elements
- **Primary Variant:** 214 75% 45% - Lighter blue for hover states and secondary elements
- **Background:** 0 0% 98% - Near-white for main content areas
- **Surface:** 0 0% 100% - Pure white for cards, modals, and elevated surfaces
- **Text Primary:** 0 0% 13% - Near-black for body text
- **Text Secondary:** 0 0% 40% - Medium gray for supporting text
- **Border:** 0 0% 88% - Light gray for dividers and borders
- **Success:** 142 70% 35% - For completed stages and approvals
- **Warning:** 38 92% 50% - For pending reviews and approaching deadlines
- **Error:** 0 65% 51% - For rejections and critical alerts
- **Info:** 199 89% 48% - For informational notices

### Dark Mode
- **Primary:** 214 85% 55% - Brighter blue for dark backgrounds
- **Background:** 0 0% 12% - Dark charcoal
- **Surface:** 0 0% 16% - Slightly lighter for cards
- **Text Primary:** 0 0% 95% - Near-white
- **Text Secondary:** 0 0% 65% - Medium gray
- **Border:** 0 0% 25% - Subtle borders

---

## Typography

### Font Families
- **Primary:** "IBM Plex Sans" (via Google Fonts) - Clean, professional, excellent for data-heavy interfaces
- **Monospace:** "IBM Plex Mono" - For file IDs, dates, and technical identifiers

### Type Scale
- **Heading 1:** 32px / 2rem, Semi-Bold (600) - Page titles
- **Heading 2:** 24px / 1.5rem, Semi-Bold (600) - Section headers
- **Heading 3:** 20px / 1.25rem, Medium (500) - Subsection headers
- **Heading 4:** 18px / 1.125rem, Medium (500) - Card titles
- **Body Large:** 16px / 1rem, Regular (400) - Primary content
- **Body:** 14px / 0.875rem, Regular (400) - Standard text
- **Small:** 12px / 0.75rem, Regular (400) - Labels, captions
- **Labels:** 14px / 0.875rem, Medium (500) - Form labels, buttons

---

## Layout System

### Spacing Primitives
Use Tailwind spacing units: **2, 3, 4, 6, 8, 12, 16** for consistent rhythm
- **Micro spacing:** p-2, gap-2 (8px) - Between related elements
- **Standard spacing:** p-4, gap-4 (16px) - Card padding, form field gaps
- **Section spacing:** p-6, py-8 (24px-32px) - Between major sections
- **Page margins:** px-8, py-12 (32px-48px) - Main content areas

### Grid System
- **Main Dashboard:** 12-column grid with 24px gutters
- **Data Tables:** Full-width fluid layouts
- **Forms:** Two-column layouts on desktop (single on mobile)
- **Sidebar Navigation:** Fixed 256px width (collapsible to 64px icons-only)

---

## Component Library

### Navigation & Structure
- **Top Header (64px height):** MOPC logo (left), breadcrumb navigation (center), user profile with department badge (right)
- **Side Navigation:** Department-based menu structure with icon + label, active state with left border accent, collapsible sub-menus for different file types
- **Breadcrumbs:** Home > Expedientes > Detalles del Expediente #12345

### Data Display
- **Expediente Cards:** White surface with subtle shadow, status badge (top-right), key metadata grid (2 columns), progress indicator showing current department, action buttons (footer)
- **Data Tables:** Sortable columns, row hover states, alternating row backgrounds (subtle), sticky headers, pagination with items-per-page selector
- **Status Badges:** Pill-shaped with department-specific colors, text in medium weight
- **Timeline/Trazabilidad:** Vertical timeline with department icons, timestamps, action descriptions, document attachments per step

### Forms & Inputs
- **Input Fields:** Clear labels above inputs, helper text below, validation states (error/success with colored border + icon), consistent height (44px)
- **File Upload Zones:** Drag-and-drop areas with dashed borders, file type restrictions displayed, thumbnail previews for uploaded documents
- **Checklists:** Checkbox groups with clear hierarchy, disabled items until prerequisites met, progress bar showing completion percentage
- **Date Pickers:** Calendar widget with institutional blue accents, preset ranges (last 30 days, this quarter)

### Actions & Feedback
- **Primary Buttons:** Solid institutional blue, white text, 44px height, medium font weight, 8px padding horizontal
- **Secondary Buttons:** Outline style with blue border, blue text, same dimensions
- **Tertiary/Ghost Buttons:** Text-only with subtle hover background
- **Notifications/Alerts:** Toast notifications (top-right), persistent alert banners for critical system messages, departmental notifications panel (bell icon in header)

### Overlays & Modals
- **Document Viewer Modal:** Full-screen overlay with dark background, PDF/image viewer with zoom controls, download and print options
- **Confirmation Dialogs:** Centered modal (max-width: 480px), clear action description, destructive actions in red, cancel button always visible
- **Side Panels:** Slide-in from right for detailed views (768px width), expediente history, document annotations

---

## Dashboard Layouts

### Main Dashboard
- **KPI Cards Row:** 4 cards showing total expedientes, pending reviews, completed this month, average processing time
- **Filters & Search Bar:** Horizontal row with department filter, date range, search by ID or propietario name
- **Expediente Table/Grid View Toggle:** Default table view with sortable columns (ID, Propietario, Etapa Actual, Departamento, Días en Etapa, Acciones)
- **Quick Actions Sidebar:** Shortcuts for "Crear Nuevo Expediente", "Reportes", "Configuración de Flujo"

### Expediente Detail View
- **Header Section:** Large expediente ID, propietario name, current stage with visual progress bar (showing all 17 stages)
- **Tab Navigation:** Información General, Documentos, Trazabilidad, Avalúo, Aspectos Legales, Finanzas
- **Document Grid:** Categorized sections (Ficha Catastral, Avalúo, Contrato, Libramiento, Actas)
- **Action Panel:** Department-specific actions based on current stage, submit/return buttons, add comments field

### Departmental Views
- **Department Queue:** Filtered view showing only expedientes assigned to logged-in user's department
- **Pending Actions List:** Prioritized by days waiting, color-coded urgency
- **Review Interface:** Split screen with document viewer (left) and checklist/approval form (right)

---

## Images

**No hero images needed** - This is an internal productivity tool. Focus on data visualization and functional UI elements.

**Icons:** Use Carbon Design System icons via CDN for consistency (document icons, department symbols, status indicators, navigation icons)

**Illustrations:** Minimal. Consider empty state illustrations only (e.g., "No expedientes found" with simple line art of folders)

---

## Accessibility & Interaction

- Maintain WCAG AA contrast ratios (4.5:1 for text)
- Keyboard navigation for all interactive elements (Tab order follows visual hierarchy)
- Focus states with visible blue outline (2px solid)
- Loading states: Skeleton screens for tables, spinner for buttons
- Responsive breakpoints: Mobile (< 640px), Tablet (640-1024px), Desktop (> 1024px)
- Dark mode toggle in user profile menu with persistent preference
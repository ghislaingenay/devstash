# Dashboard UI Spec

This document outlines the requirements for the dashboard UI, combining all three phases of development.

## Phase 1: Initial Layout and Setup

### Overview

This is phase 1 of 3 for the dashboard UI layout. Use the screenshot referenced below for how it should look.

### Requirements for phase 1

- ShadCN UI initialization and components
- ShadCN component installation
- Dashboard route at /dashboard
- Main dashboard layout and any global styles
- Dark mode by default
- Top bar with search and new item button (display only)
- Placeholder for sidebar and main area. Just add an h2 with "Sidebar" and "Main" for now.

## Phase 2: Sidebar Implementation

### Overview

This is phase 2 of 3 for the dashboard UI layout. Use the screenshot referenced below for how it should look. Use the data from the mock data file referenced below. Just import it directly for now until we implement a database.

### Requirements for phase 2

- Collapsible sidebar
- Items/types with links to /items/TYPE (eg.items/snippets)
- Favorite collections
- Most recent collections
- User avatar area at the bottom
- Drawer icon to open/close sidebar
- Always a drawer on mobile view

## Phase 3: Main Content Area

### Overview

This is phase 3 of 3 for the dashboard UI layout. Use the screenshot referenced below for how it should look. Use the data from the mock data file referenced below. Just import it directly for now until we implement a database.

### Requirements for phase 3

- The main area to the right
- Recent collections
- Pinned Items
- 10 Recent items
- 4 stats cards at the top for number of items, collections, favorite items and favorite collections (Not in screenshot)

## References

- @context/screenshots/dashboard-ui-main.png
- @context/project-overview.md
- @src/lib/mock-data.ts

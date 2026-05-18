# 🚀 AI Blog Platform — Client Development Instructions

# 1. Frontend Tech Stack

## Core Framework
- Next.js 15
- TypeScript

## Styling
- Tailwind CSS
- shadcn/ui

## State Management
- Redux Toolkit
- React Redux

## API Handling
- Axios

## Form Handling
- React Hook Form
- Zod
- @hookform/resolvers

## UI Libraries
- Lucide React
- Sonner
- Framer Motion

## Table Management
- TanStack React Table

## Theme
- next-themes

---

# 2. Frontend Architecture Rules

Use scalable feature-based modular architecture.

## MUST FOLLOW

- reusable components
- reusable forms
- reusable tables
- reusable modals
- reusable API services
- centralized error handling
- centralized API handling
- scalable folder structure

---

# 3. Frontend Folder Structure

```txt
src/
│
├── app/
│
├── modules/
│   ├── auth/
│   ├── dashboard/
│   ├── blogs/
│   ├── categories/
│   ├── tags/
│   ├── users/
│   ├── comments/
│   ├── analytics/
│   └── settings/
│
├── components/
│   ├── ui/
│   ├── shared/
│   ├── forms/
│   ├── tables/
│   ├── layouts/
│   └── feedback/
│
├── services/
│   ├── api/
│   ├── axios/
│   └── interceptors/
│
├── store/
│
├── hooks/
│
├── providers/
│
├── constants/
│
├── types/
│
├── utils/
│
├── styles/
│
└── middleware.ts
```

---

# 4. App Router Rules

Use Next.js App Router.

## Example Structure

```txt
app/
│
├── (auth)/
├── (dashboard)/
├── (public)/
├── api/
├── layout.tsx
└── page.tsx
```

---

# 5. Layout Architecture

# Admin Layout

Desktop-first layout.

## Layout Features

- Sidebar
- Header
- Breadcrumb
- Notification dropdown
- Global search

---

# Public Layout

Responsive layout.

## Features

- Navbar
- Footer
- Mobile menu
- Search bar

---

# 6. API Architecture

Use centralized Axios API client.

## Required File

```txt
src/services/api/client.ts
```

---

# 7. Axios Configuration Rules

## MUST INCLUDE

- baseURL
- timeout
- JWT token interceptor
- request interceptor
- response interceptor
- auto logout on 401
- global API error handling

---

# 8. API Service Structure

Every module MUST have separate service files.

## Example

```txt
services/
│
├── auth.service.ts
├── blogs.service.ts
├── categories.service.ts
├── tags.service.ts
├── users.service.ts
├── comments.service.ts
└── analytics.service.ts
```

---

# 9. API Response Handling Rules

Normalize all API responses.

## Success Response

```ts
{
  success: true,
  message: "",
  data: {},
  meta: {}
}
```

## Error Response

```ts
{
  success: false,
  message: "",
  errors: []
}
```

---

# 10. State Management Rules

Use Redux Toolkit ONLY for global state.

## Global States

- auth user
- sidebar state
- theme
- global filters
- app settings

## Local State

Use component state for:
- forms
- modals
- temporary UI state

---

# 11. Redux Folder Structure

```txt
store/
│
├── index.ts
├── provider.tsx
│
├── slices/
│   ├── auth.slice.ts
│   ├── ui.slice.ts
│   └── settings.slice.ts
│
└── hooks.ts
```

---

# 12. Authentication Rules

Use JWT authentication.

## Flow

```txt
Login
   ↓
Save token
   ↓
Axios interceptor
   ↓
Protected routes
```

---

# 13. Protected Route Rules

Support:
- authentication protection
- role-based access
- redirect unauthorized users

---

# 14. Form Architecture

Use:
- React Hook Form
- Zod validation

## MUST FOLLOW

- reusable form components
- reusable validation schemas
- inline validation errors
- loading buttons
- form reset support

---

# 15. Form Component Structure

```txt
components/forms/
│
├── form-input.tsx
├── form-textarea.tsx
├── form-select.tsx
├── form-editor.tsx
├── form-upload.tsx
└── form-submit-button.tsx
```

---

# 16. Reusable CRUD Architecture

All CRUD pages MUST use reusable components.

## Reusable Components

- DataTable
- FormModal
- DeleteModal
- ConfirmDialog
- StatusBadge
- SearchFilterBar
- Pagination

---

# 17. Table Architecture

Use TanStack React Table.

## Table Features

- sorting
- pagination
- search
- filters
- row actions
- column visibility

---

# 18. Modal Architecture

Use reusable modal system.

## Modal Types

- Create Modal
- Edit Modal
- Delete Modal
- Preview Modal

---

# 19. Shared Components Rules

Create reusable shared components.

## Shared Components

```txt
Button
Input
Textarea
Select
Card
Badge
Modal
Drawer
Dropdown
Tabs
Pagination
Breadcrumb
Loader
EmptyState
ErrorState
```

---

# 20. Blog Module UI Features

# Blog List Page

Features:
- table listing
- search
- filters
- pagination
- bulk actions

# Blog Create/Edit Page

Features:
- rich text editor
- category select
- tags select
- image upload
- SEO panel
- preview mode
- draft/publish actions

---

# 21. Rich Text Editor Rules

Editor MUST support:

- headings
- bold
- italic
- tables
- image embed
- code block
- markdown
- lists
- blockquote

---

# 22. Search & Filter Rules

Reusable search/filter system.

## Filters

- search
- category
- tags
- status
- date

---

# 23. Loading & Error UI Rules

Every page MUST support:

- loading state
- empty state
- error state
- skeleton loaders

---

# 24. Toast Notification Rules

Use Sonner.

## Toast Types

- success
- error
- warning
- info

---

# 25. Theme Rules

Support:
- light mode
- dark mode

Use:
- next-themes

---

# 26. Styling Rules

Use:
- Tailwind CSS
- shadcn/ui

## UI Style

- clean layout
- premium dashboard UI
- soft shadows
- rounded cards
- proper spacing
- smooth transitions

---

# 27. Responsive Rules

## Admin Portal

Desktop-first responsive layout.

## Public Portal

Mobile responsive layout.

---

# 28. Error Handling Rules

Create centralized error handling.

## Required File

```txt
src/utils/error-handler.ts
```

## MUST HANDLE

- API errors
- validation errors
- network errors
- 401
- 403
- 404
- 500

---

# 29. Route Structure

# Admin Routes

```txt
/dashboard
/blogs
/categories
/tags
/users
/comments
/settings
/analytics
```

# Public Routes

```txt
/
/blogs
/blogs/[slug]
/categories/[slug]
/authors/[slug]
```

---

# 30. File Upload Rules

Support:
- drag & drop upload
- image preview
- file validation
- upload progress

---

# 31. SEO Rules

Use Next.js metadata API.

## SEO Features

- dynamic title
- meta description
- open graph
- twitter card

---

# 32. Performance Rules

Use:
- lazy loading
- dynamic imports
- memoization
- image optimization
- pagination
- debounce search

---

# 33. Coding Standards

## MUST FOLLOW

- strict TypeScript
- avoid any type
- reusable logic
- small components
- clean code
- modular architecture

---

# 34. Naming Conventions

## Components

```txt
PascalCase
```

Example:

```txt
BlogCard.tsx
UserTable.tsx
```

## Hooks

```txt
useHookName
```

Example:

```txt
useAuth.ts
useBlogs.ts
```

## Services

```txt
feature-name.service.ts
```

Example:

```txt
blogs.service.ts
users.service.ts
```

---

# 35. Environment Variables

Use `.env.local`

## Required Variables

```env
NEXT_PUBLIC_API_URL=
```

Never hardcode API URLs.

---

# 36. Package Installation

## Required Packages

```bash
npm install axios
npm install @reduxjs/toolkit react-redux
npm install react-hook-form
npm install zod
npm install @hookform/resolvers
npm install sonner
npm install lucide-react
npm install framer-motion
npm install next-themes
npm install @tanstack/react-table
```

---

# 37. Future Ready Architecture

Frontend architecture should support future:

- AI blog generation
- subscriptions
- notifications
- analytics
- multi-language
- team collaboration

Without major refactoring.

---

# 38. IMPORTANT DEVELOPMENT RULES

## MUST FOLLOW

- reusable components
- reusable forms
- reusable tables
- reusable modals
- reusable layouts
- centralized API handling
- centralized error handling
- scalable architecture
- maintainable code
- production-ready structure
- no duplicate logic

Frontend should look premium and modern.
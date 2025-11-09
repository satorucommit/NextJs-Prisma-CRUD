# Dark Mode Setup Guide

## How Dark Mode Works

The dark mode implementation uses Tailwind CSS's built-in dark mode support with the `class` strategy.

### Key Components

1. **ThemeToggle Component** (`src/components/ThemeToggle.tsx`)
   - Manages theme state in localStorage
   - Toggles the `dark` class on the `<html>` element
   - Respects system preferences on first load

2. **Layout Configuration** (`src/app/layout.tsx`)
   - Includes `suppressHydrationWarning` on `<html>` to prevent hydration mismatch
   - ThemeToggle is placed in the header for easy access

### Usage in Components

Use Tailwind's `dark:` prefix for dark mode styles:

```tsx
<div className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
  Content
</div>
```

### Color Palette

**Light Mode:**
- Background: `bg-gray-50`
- Cards: `bg-white`
- Text: `text-gray-900`
- Borders: `border-gray-200`

**Dark Mode:**
- Background: `dark:bg-gray-900`
- Cards: `dark:bg-gray-800`
- Text: `dark:text-white` / `dark:text-gray-100`
- Borders: `dark:border-gray-700`

### Testing

1. Click the theme toggle in the header
2. Theme preference is saved to localStorage
3. Refresh the page - theme persists
4. Works across all pages

## Customization

To change the default theme behavior, edit `src/components/ThemeToggle.tsx`:

```tsx
// Force dark mode by default
const shouldBeDark = theme === 'dark' || (!theme && true);

// Force light mode by default
const shouldBeDark = theme === 'dark' || (!theme && false);
```

# Quick Start Guide

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup Database
Make sure your `.env` file has the correct `DATABASE_URL`:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/dbname"
```

### 3. Run Migrations
```bash
npx prisma migrate dev
npx prisma generate
```

### 4. Start Development Server
```bash
npm run dev
```

Visit: http://localhost:3000

---

## 🎨 New Features Overview

### 1. **Dark Mode** 🌙
- Toggle in the header (top-right)
- Automatically saves your preference
- Works across all pages

### 2. **Toast Notifications** 🔔
- Success messages (green)
- Error messages (red)
- Info messages (blue)
- Warning messages (yellow)
- Auto-dismiss after 3 seconds

### 3. **Confirmation Modals** ⚠️
- Prevents accidental deletions
- Clean, modern design
- Keyboard accessible

### 4. **Loading Skeletons** ⏳
- Shows while data is loading
- Smooth pulsing animation
- Prevents layout shift

### 5. **Improved Design** ✨
- Modern, clean interface
- Responsive grid layouts
- Smooth animations
- Professional color scheme

---

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Main layout with ToastProvider & ThemeToggle
│   ├── page.tsx            # Home page
│   ├── posts/
│   │   ├── page.tsx        # Posts list
│   │   ├── new/
│   │   │   └── page.tsx    # Create post
│   │   └── [id]/
│   │       ├── page.tsx    # Post detail
│   │       └── edit/
│   │           └── page.tsx # Edit post
│   └── api/
│       └── posts/          # API routes
├── components/
│   ├── Toast.tsx           # Toast notification component
│   ├── ToastContainer.tsx  # Toast provider & context
│   ├── ConfirmModal.tsx    # Confirmation modal
│   ├── ThemeToggle.tsx     # Dark mode toggle
│   ├── LoadingSkeleton.tsx # Loading skeletons
│   ├── PostForm.tsx        # Post form (create/edit)
│   └── PostList.tsx        # Posts list display
├── lib/
│   └── prisma.ts           # Prisma client
└── styles/
    └── globals.css         # Global styles & animations
```

---

## 🎯 Common Tasks

### Create a New Post
1. Click "Create Post" in header or home page
2. Fill in title and content
3. Click "Create Post"
4. See success toast
5. Redirected to posts list

### Edit a Post
1. Go to posts list or post detail
2. Click "Edit" button
3. Modify title or content
4. Click "Update Post"
5. See success toast
6. Redirected to post detail

### Delete a Post
1. Go to posts list or post detail
2. Click "Delete" button
3. Confirm in modal
4. See success toast
5. Post is removed

### Toggle Dark Mode
1. Click sun/moon icon in header
2. Theme switches instantly
3. Preference is saved
4. Persists across page reloads

---

## 🎨 Customization

### Change Colors
Edit Tailwind classes in components:
```tsx
// Primary color (currently blue)
bg-blue-600 hover:bg-blue-700

// Change to purple
bg-purple-600 hover:bg-purple-700
```

### Change Toast Duration
Edit `src/components/Toast.tsx`:
```tsx
duration?: number; // default is 3000ms (3 seconds)
```

### Add New Toast Types
Edit `src/components/Toast.tsx`:
```tsx
export type ToastType = 'success' | 'error' | 'info' | 'warning' | 'custom';
```

### Customize Animations
Edit `src/styles/globals.css`:
```css
@keyframes yourAnimation {
  from { /* start state */ }
  to { /* end state */ }
}
```

---

## 🐛 Troubleshooting

### Dark mode not working?
- Check browser console for errors
- Clear localStorage: `localStorage.clear()`
- Refresh the page

### Toasts not appearing?
- Verify `ToastProvider` is in `layout.tsx`
- Check that you're using `useToast()` hook correctly
- Look for console errors

### Styles not applying?
- Restart dev server: `npm run dev`
- Clear browser cache
- Check Tailwind CSS is configured correctly

### Database connection issues?
- Verify `.env` file exists
- Check `DATABASE_URL` is correct
- Ensure PostgreSQL is running
- Run `npx prisma generate`

---

## 📚 Learn More

### Tailwind CSS
- [Tailwind Documentation](https://tailwindcss.com/docs)
- [Dark Mode Guide](https://tailwindcss.com/docs/dark-mode)

### Next.js
- [Next.js Documentation](https://nextjs.org/docs)
- [App Router Guide](https://nextjs.org/docs/app)

### Prisma
- [Prisma Documentation](https://www.prisma.io/docs)
- [Prisma Client API](https://www.prisma.io/docs/reference/api-reference/prisma-client-reference)

---

## 🎉 You're All Set!

Your CRUD application now has:
- ✅ Beautiful, modern UI
- ✅ Dark mode support
- ✅ Toast notifications
- ✅ Confirmation modals
- ✅ Loading states
- ✅ Responsive design
- ✅ Smooth animations

**Enjoy building! 🚀**

# Testing Checklist

## 🧪 How to Test All New Features

### Prerequisites
1. Make sure your database is running
2. Run `npm install` (if needed)
3. Run `npx prisma generate`
4. Start the dev server: `npm run dev`

---

## ✅ Feature Testing

### 1. Dark Mode
- [ ] Click the theme toggle in the header (sun/moon icon)
- [ ] Verify the entire page switches to dark mode
- [ ] Refresh the page - theme should persist
- [ ] Toggle back to light mode
- [ ] Check all pages (home, posts list, post detail, create, edit)
- [ ] Verify all components look good in both modes

**Expected Result:** Smooth theme switching with no visual glitches

---

### 2. Toast Notifications

#### Success Toasts
- [ ] Create a new post → Should show "Post created successfully!"
- [ ] Update a post → Should show "Post updated successfully!"
- [ ] Delete a post → Should show "Post deleted successfully!"

#### Error Toasts
- [ ] Try to access a non-existent post → Should show error
- [ ] Simulate network error (disconnect internet) → Should show error

**Expected Result:** 
- Toast appears in top-right corner
- Auto-dismisses after 3 seconds
- Can be manually closed with X button
- Multiple toasts stack vertically

---

### 3. Confirmation Modals

#### Delete Confirmation
- [ ] Go to posts list
- [ ] Click "Delete" on any post
- [ ] Modal should appear asking for confirmation
- [ ] Click "Cancel" → Modal closes, post not deleted
- [ ] Click "Delete" again
- [ ] Click "Delete" in modal → Post is deleted, toast appears

#### From Post Detail Page
- [ ] Open any post
- [ ] Click "Delete Post" button
- [ ] Verify modal appears
- [ ] Test both Cancel and Delete actions

**Expected Result:**
- Modal has backdrop (darkened background)
- Modal animates in smoothly
- Clicking outside modal doesn't close it
- Must click Cancel or Delete button

---

### 4. Loading Skeletons

#### Posts List
- [ ] Navigate to `/posts`
- [ ] You should see 3 skeleton cards while loading
- [ ] After loading, real posts appear

#### Post Detail
- [ ] Click on any post
- [ ] You should see a skeleton layout while loading
- [ ] After loading, real content appears

#### Edit Form
- [ ] Click "Edit" on any post
- [ ] You should see a form skeleton while loading
- [ ] After loading, form with data appears

**Expected Result:**
- Skeletons have pulsing animation
- Layout matches the actual content
- No layout shift when content loads

---

### 5. Improved Styling

#### Home Page
- [ ] Check the hero section with welcome message
- [ ] Verify the two main cards (View Posts, Create Post)
- [ ] Check the three feature cards at the bottom
- [ ] Hover over cards → Should have shadow effect

#### Posts List
- [ ] Posts should be in a grid (3 columns on desktop, 2 on tablet, 1 on mobile)
- [ ] Each card should have hover effect
- [ ] Buttons should have proper colors:
  - View: Blue
  - Edit: Green
  - Delete: Red
- [ ] Empty state should show when no posts exist

#### Post Detail
- [ ] Clean article layout
- [ ] Dates displayed nicely
- [ ] Action buttons at the bottom
- [ ] Back link at the top

#### Forms (Create/Edit)
- [ ] Centered layout with max-width
- [ ] Input fields have focus states (blue ring)
- [ ] Submit button shows loading spinner when submitting
- [ ] Button text changes (e.g., "Creating..." / "Updating...")

**Expected Result:**
- Consistent design across all pages
- Smooth hover and focus effects
- Responsive on all screen sizes

---

### 6. Responsive Design

Test on different screen sizes:

#### Desktop (1920px+)
- [ ] 3-column grid for posts
- [ ] Wide layout with proper spacing
- [ ] All elements visible

#### Tablet (768px - 1024px)
- [ ] 2-column grid for posts
- [ ] Header navigation still horizontal
- [ ] Comfortable spacing

#### Mobile (< 768px)
- [ ] 1-column grid for posts
- [ ] Header might need to stack
- [ ] Touch-friendly button sizes
- [ ] No horizontal scrolling

**Expected Result:**
- Layout adapts smoothly
- No broken layouts
- All content accessible

---

## 🐛 Common Issues & Solutions

### Issue: Dark mode flashes on page load
**Solution:** This is normal on first load. The theme is applied after JavaScript loads.

### Issue: Toasts don't appear
**Solution:** Make sure the page is wrapped in `<ToastProvider>` (should be in layout.tsx)

### Issue: Modal doesn't close
**Solution:** Check that you're calling the `onCancel` or `onConfirm` callbacks

### Issue: Skeletons don't show
**Solution:** Make sure the `loading` state is set to `true` initially

### Issue: Styles not applying
**Solution:** 
1. Check if Tailwind CSS is properly configured
2. Restart the dev server
3. Clear browser cache

---

## 📱 Browser Testing

Test in multiple browsers:
- [ ] Chrome/Edge
- [ ] Firefox
- [ ] Safari (if on Mac)
- [ ] Mobile browsers (Chrome Mobile, Safari Mobile)

---

## ♿ Accessibility Testing

- [ ] Tab through all interactive elements
- [ ] Verify focus indicators are visible
- [ ] Test with keyboard only (no mouse)
- [ ] Check color contrast in both light and dark modes
- [ ] Test with screen reader (optional but recommended)

---

## 🎯 Final Checks

- [ ] All pages load without errors
- [ ] Console has no errors
- [ ] All CRUD operations work (Create, Read, Update, Delete)
- [ ] Dark mode works everywhere
- [ ] Toasts appear for all actions
- [ ] Modals work correctly
- [ ] Loading states show appropriately
- [ ] Footer shows "Ved" instead of "NamanMadharia"
- [ ] Design looks professional and consistent

---

## 📸 Screenshots to Take

For documentation:
1. Home page (light mode)
2. Home page (dark mode)
3. Posts list with cards
4. Post detail page
5. Create/Edit form
6. Toast notification example
7. Confirmation modal
8. Loading skeleton

---

## 🚀 Performance Check

- [ ] Page loads quickly
- [ ] Animations are smooth (60fps)
- [ ] No layout shifts
- [ ] Images load properly (if any)
- [ ] No memory leaks (check DevTools)

---

## ✅ Sign-off

Once all tests pass:
- [ ] All features working as expected
- [ ] No console errors
- [ ] Design looks good in light and dark mode
- [ ] Responsive on all screen sizes
- [ ] Ready for production!

---

**Happy Testing! 🎉**

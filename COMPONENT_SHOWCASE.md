# Component Showcase

## 🎨 All New Components & Their Usage

---

## 1. Toast Notifications

### Import
```tsx
import { useToast } from '@/components/ToastContainer';
```

### Usage
```tsx
function MyComponent() {
  const { showToast } = useToast();

  const handleSuccess = () => {
    showToast('Operation completed successfully!', 'success');
  };

  const handleError = () => {
    showToast('Something went wrong', 'error');
  };

  const handleInfo = () => {
    showToast('Here is some useful information', 'info');
  };

  const handleWarning = () => {
    showToast('Please be careful with this action', 'warning');
  };

  return (
    <div>
      <button onClick={handleSuccess}>Show Success</button>
      <button onClick={handleError}>Show Error</button>
      <button onClick={handleInfo}>Show Info</button>
      <button onClick={handleWarning}>Show Warning</button>
    </div>
  );
}
```

### Props
- `message`: string - The message to display
- `type`: 'success' | 'error' | 'info' | 'warning'
- `duration`: number (optional) - Auto-dismiss time in ms (default: 3000)

### Features
- ✅ Auto-dismiss after 3 seconds
- ✅ Manual close button
- ✅ Slide-in animation
- ✅ Multiple toasts stack vertically
- ✅ Dark mode support
- ✅ Color-coded by type

---

## 2. Confirmation Modal

### Import
```tsx
import ConfirmModal from '@/components/ConfirmModal';
```

### Usage
```tsx
function MyComponent() {
  const [showModal, setShowModal] = useState(false);

  const handleDelete = () => {
    // Perform delete action
    console.log('Deleted!');
    setShowModal(false);
  };

  return (
    <>
      <button onClick={() => setShowModal(true)}>
        Delete Item
      </button>

      <ConfirmModal
        isOpen={showModal}
        title="Delete Item"
        message="Are you sure you want to delete this item? This action cannot be undone."
        onConfirm={handleDelete}
        onCancel={() => setShowModal(false)}
        confirmText="Delete"
        cancelText="Cancel"
        type="danger"
      />
    </>
  );
}
```

### Props
- `isOpen`: boolean - Controls modal visibility
- `title`: string - Modal title
- `message`: string - Modal message/description
- `onConfirm`: () => void - Callback when confirmed
- `onCancel`: () => void - Callback when cancelled
- `confirmText`: string (optional) - Confirm button text (default: "Confirm")
- `cancelText`: string (optional) - Cancel button text (default: "Cancel")
- `type`: 'danger' | 'warning' | 'info' (optional) - Button color (default: "danger")

### Features
- ✅ Backdrop overlay
- ✅ Fade-in animation
- ✅ Scale-in animation for modal
- ✅ Dark mode support
- ✅ Keyboard accessible
- ✅ Three color variants

---

## 3. Loading Skeletons

### Import
```tsx
import { 
  PostListSkeleton, 
  PostDetailSkeleton, 
  FormSkeleton 
} from '@/components/LoadingSkeleton';
```

### Usage

#### Post List Skeleton
```tsx
function PostsPage() {
  const [loading, setLoading] = useState(true);
  const [posts, setPosts] = useState([]);

  return (
    <div>
      {loading ? (
        <PostListSkeleton />
      ) : (
        <PostList posts={posts} />
      )}
    </div>
  );
}
```

#### Post Detail Skeleton
```tsx
function PostDetailPage() {
  const [loading, setLoading] = useState(true);
  const [post, setPost] = useState(null);

  return (
    <div>
      {loading ? (
        <PostDetailSkeleton />
      ) : (
        <PostDetail post={post} />
      )}
    </div>
  );
}
```

#### Form Skeleton
```tsx
function EditPostPage() {
  const [loading, setLoading] = useState(true);
  const [post, setPost] = useState(null);

  return (
    <div>
      {loading ? (
        <FormSkeleton />
      ) : (
        <PostForm post={post} />
      )}
    </div>
  );
}
```

### Features
- ✅ Pulsing animation
- ✅ Matches actual content layout
- ✅ Dark mode support
- ✅ No layout shift when content loads
- ✅ Three variants for different use cases

---

## 4. Theme Toggle

### Import
```tsx
import ThemeToggle from '@/components/ThemeToggle';
```

### Usage
```tsx
function Header() {
  return (
    <header>
      <nav>
        <ul>
          <li><a href="/">Home</a></li>
          <li><a href="/posts">Posts</a></li>
        </ul>
        <ThemeToggle />
      </nav>
    </header>
  );
}
```

### Features
- ✅ Toggle between light and dark mode
- ✅ Saves preference to localStorage
- ✅ Respects system preferences on first load
- ✅ Smooth transition animation
- ✅ Sun/moon icons
- ✅ No props needed (self-contained)

### How It Works
1. Checks localStorage for saved theme
2. Falls back to system preference
3. Toggles `dark` class on `<html>` element
4. Saves preference on change

---

## 5. Post Form (Enhanced)

### Import
```tsx
import PostForm from '@/components/PostForm';
```

### Usage

#### Create Mode
```tsx
function CreatePostPage() {
  const handleSubmit = async (data) => {
    // Handle post creation
    await createPost(data);
  };

  return <PostForm onSubmit={handleSubmit} />;
}
```

#### Edit Mode
```tsx
function EditPostPage() {
  const [post, setPost] = useState(null);

  const handleSubmit = async (data) => {
    // Handle post update
    await updatePost(post.id, data);
  };

  return <PostForm post={post} onSubmit={handleSubmit} />;
}
```

### Props
- `post`: Post (optional) - Existing post data for edit mode
- `onSubmit`: (data: { title: string; content: string }) => Promise<void> | void

### Features
- ✅ Auto-detects create vs edit mode
- ✅ Loading spinner on submit
- ✅ Toast notifications
- ✅ Form validation
- ✅ Dark mode support
- ✅ Disabled state while submitting
- ✅ Focus states on inputs

---

## 6. Post List (Enhanced)

### Import
```tsx
import PostList from '@/components/PostList';
```

### Usage
```tsx
function PostsPage() {
  const [posts, setPosts] = useState([]);

  const handleDelete = async (id) => {
    await deletePost(id);
    setPosts(posts.filter(p => p.id !== id));
  };

  return <PostList posts={posts} onDelete={handleDelete} />;
}
```

### Props
- `posts`: Post[] - Array of posts to display
- `onDelete`: (id: number) => Promise<void> | void (optional) - Delete callback

### Features
- ✅ Grid layout (responsive)
- ✅ Confirmation modal for delete
- ✅ Toast notifications
- ✅ Empty state with CTA
- ✅ Card hover effects
- ✅ Action buttons (View, Edit, Delete)
- ✅ Dark mode support
- ✅ Line clamping for long text

---

## 🎨 Styling Patterns

### Card Component
```tsx
<div className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow p-6">
  {/* Content */}
</div>
```

### Button Variants
```tsx
// Primary
<button className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-800 text-white font-semibold py-2 px-6 rounded-lg transition-colors">
  Primary
</button>

// Success
<button className="bg-green-600 hover:bg-green-700 dark:bg-green-700 dark:hover:bg-green-800 text-white font-semibold py-2 px-6 rounded-lg transition-colors">
  Success
</button>

// Danger
<button className="bg-red-600 hover:bg-red-700 dark:bg-red-700 dark:hover:bg-red-800 text-white font-semibold py-2 px-6 rounded-lg transition-colors">
  Danger
</button>
```

### Input Fields
```tsx
<input 
  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 transition-colors"
/>
```

### Text Styles
```tsx
// Heading
<h1 className="text-4xl font-bold text-gray-900 dark:text-white">
  Heading
</h1>

// Body
<p className="text-gray-600 dark:text-gray-300">
  Body text
</p>

// Muted
<span className="text-gray-500 dark:text-gray-400 text-sm">
  Muted text
</span>
```

---

## 🎭 Animation Classes

### Fade In
```tsx
<div className="animate-fade-in">
  {/* Content */}
</div>
```

### Slide In
```tsx
<div className="animate-slide-in">
  {/* Content */}
</div>
```

### Scale In
```tsx
<div className="animate-scale-in">
  {/* Content */}
</div>
```

### Pulse (Loading)
```tsx
<div className="animate-pulse">
  {/* Skeleton content */}
</div>
```

---

## 📱 Responsive Utilities

### Grid Layouts
```tsx
// 1 column on mobile, 2 on tablet, 3 on desktop
<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
  {/* Items */}
</div>
```

### Text Clamping
```tsx
// Clamp to 2 lines
<p className="line-clamp-2">
  Long text that will be truncated...
</p>

// Clamp to 3 lines
<p className="line-clamp-3">
  Long text that will be truncated...
</p>
```

---

## 🎯 Best Practices

### 1. Always Wrap in ToastProvider
```tsx
// In layout.tsx
<ToastProvider>
  {children}
</ToastProvider>
```

### 2. Use Loading States
```tsx
const [loading, setLoading] = useState(true);

// Show skeleton while loading
{loading ? <Skeleton /> : <Content />}
```

### 3. Confirm Destructive Actions
```tsx
// Always use modal for delete
<ConfirmModal
  type="danger"
  title="Delete Item"
  message="This cannot be undone"
  onConfirm={handleDelete}
/>
```

### 4. Provide Feedback
```tsx
// Show toast after actions
showToast('Action completed!', 'success');
```

### 5. Support Dark Mode
```tsx
// Always add dark: variants
className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
```

---

## 🚀 Quick Copy-Paste Examples

### Complete Delete Flow
```tsx
const [showDeleteModal, setShowDeleteModal] = useState(false);
const [deleting, setDeleting] = useState(false);
const { showToast } = useToast();

const handleDelete = async () => {
  setDeleting(true);
  try {
    await deleteItem(id);
    showToast('Item deleted successfully!', 'success');
    router.push('/items');
  } catch (error) {
    showToast('Failed to delete item', 'error');
  } finally {
    setDeleting(false);
    setShowDeleteModal(false);
  }
};

return (
  <>
    <button onClick={() => setShowDeleteModal(true)}>
      Delete
    </button>
    
    <ConfirmModal
      isOpen={showDeleteModal}
      title="Delete Item"
      message="Are you sure?"
      onConfirm={handleDelete}
      onCancel={() => setShowDeleteModal(false)}
      confirmText={deleting ? 'Deleting...' : 'Delete'}
      type="danger"
    />
  </>
);
```

### Complete Form Submission
```tsx
const [submitting, setSubmitting] = useState(false);
const { showToast } = useToast();

const handleSubmit = async (data) => {
  setSubmitting(true);
  try {
    await saveData(data);
    showToast('Saved successfully!', 'success');
    router.push('/success');
  } catch (error) {
    showToast('Failed to save', 'error');
  } finally {
    setSubmitting(false);
  }
};
```

### Complete Data Fetching
```tsx
const [data, setData] = useState(null);
const [loading, setLoading] = useState(true);
const { showToast } = useToast();

useEffect(() => {
  const fetchData = async () => {
    try {
      const response = await fetch('/api/data');
      if (!response.ok) throw new Error('Failed to fetch');
      setData(await response.json());
    } catch (error) {
      showToast('Failed to load data', 'error');
    } finally {
      setLoading(false);
    }
  };
  fetchData();
}, []);

return loading ? <Skeleton /> : <Content data={data} />;
```

---

**Happy Coding! 🎉**

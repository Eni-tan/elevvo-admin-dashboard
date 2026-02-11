# Quick Start Guide

## 🚀 Installation & Setup (5 minutes)

### Step 1: Install Dependencies
```bash
cd "elevvo internship project task 6"
npm install
```

This will install:
- React 18.2.0
- React Router DOM 6.20.0
- Recharts 2.10.0
- Vite build tools

### Step 2: Start Development Server
```bash
npm run dev
```

The app will be available at: **http://localhost:5173**

### Step 3: Navigate the Dashboard

**Available Routes:**
- **/** - Overview page (dashboard with stats, chart, activity)
- **/projects** - Projects management (table with 6 mock projects)
- **/profile** - User profile (editable form)

Click the navigation items in the sidebar to move between pages.

---

## 🎮 Interactive Features to Try

### 1. **Sidebar Navigation**
- Click the menu icon (☰) to collapse/expand the sidebar
- Try clicking on Overview, Projects, and Profile links
- Notice the active link highlighting in blue

### 2. **Notification Dropdown**
- Click the bell icon (🔔) in the header
- See 3 mock notifications
- Click outside to close

### 3. **Edit Profile**
- Go to the Profile page
- Click "Edit Profile" button
- Modify name, email, or password
- Click "Save Changes" to see success message

### 4. **Responsive Design**
- Resize your browser window to test responsiveness
- Try the app on different screen sizes:
  - Desktop (1024px+): Full layout
  - Tablet (768px): Collapsed sidebar
  - Mobile (480px): Minimal UI

### 5. **Interactive Elements**
- Hover over stat cards to see lift effect
- Check different project status badges (Completed, In Progress, Planning)
- Try the New Project and action buttons

---

## 📁 Project Structure at a Glance

```
src/
├── components/        # Reusable UI components
├── pages/            # Full page components
├── assets/           # Images and logos (placeholders)
├── styles/           # Global styles
├── App.jsx           # Main app with routing
└── main.jsx          # Entry point
```

Each component has its own CSS Module for isolated styling.

---

## 🔧 Available Scripts

```bash
# Start development server (with hot reload)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 📝 Key Files Reference

| File | Purpose |
|------|---------|
| `src/App.jsx` | Routes and main layout |
| `src/components/Sidebar/Sidebar.jsx` | Navigation sidebar |
| `src/components/Header/Header.jsx` | Top header with user info |
| `src/pages/Overview/Overview.jsx` | Dashboard page |
| `src/pages/Projects/Projects.jsx` | Projects table page |
| `src/pages/Profile/Profile.jsx` | User profile form |

---

## 🎨 Customization Guide

### Change Colors
Edit the color palette in any component's CSS Module:
- Primary Blue: `#3498db` → your color
- Success Green: `#2ecc71` → your color
- Sidebar Dark: `#2c3e50` → your color

### Replace Placeholder Images
1. Add your logo to: `src/assets/logos/`
2. Add your avatar to: `src/assets/images/`
3. Update image paths in components (search for "TODO:" comments)

### Add New Routes
1. Create a new page component in `src/pages/`
2. Add CSS Module (e.g., `NewPage.module.css`)
3. Import in `src/App.jsx` and add Route:
```jsx
<Route path="/new-page" element={<NewPage />} />
```
4. Add NavLink in Sidebar

---

## 🐛 Troubleshooting

### Port Already in Use
If port 5173 is in use, Vite will automatically try the next available port.

### Module Not Found Errors
Ensure all files are created in the correct locations with proper filenames.

### Styling Not Applied
Check that CSS Module imports use the correct path:
```jsx
import styles from "./ComponentName.module.css";
```

---

## 📚 Next Steps

1. **Replace Mock Data** - Update arrays in component files
2. **Add Backend** - Connect to API endpoints
3. **Implement Features** - Add search, filters, exports
4. **Deploy** - Build and deploy to hosting service

---

## 💡 Tips & Tricks

- **Hot Reload:** Vite automatically refreshes when you save files
- **React DevTools:** Install React DevTools browser extension for debugging
- **CSS Modules:** Each component's styles are isolated (no conflicts)
- **NavLink:** Automatically adds `.active` class to current route

---

## 🎯 What's Inside

✅ 5 Reusable Components
✅ 3 Full Pages with Routing
✅ 8 CSS Module files
✅ Mock Data (stats, projects, notifications, activities)
✅ Fully Responsive Design
✅ Professional Styling
✅ Clean Code Architecture
✅ Ready to Extend

---

**Happy Coding! 🎉**

For detailed information, see README.md and PROJECT_SUMMARY.md

# React Admin Dashboard

A complete, multi-page admin dashboard application built with React, featuring responsive design and clean component architecture.

## Features

✨ **Key Features:**
- Multi-page dashboard with React Router navigation
- Responsive sidebar that collapses on small screens
- Persistent header with notification dropdown
- 4 stat cards with trend indicators
- Revenue & clients trend chart using Recharts
- Recent activity feed
- Projects management table
- User profile form
- Fully responsive design (desktop, tablet, mobile)
- CSS Modules for isolated component styling
- Semantic HTML structure

## Tech Stack

- **React 18.2.0** - UI library
- **React Router DOM 6.20.0** - Navigation and routing
- **Recharts 2.10.0** - Data visualization
- **Vite** - Build tool and development server
- **CSS Modules** - Scoped styling

## Project Structure

```
src/
├── components/
│   ├── Sidebar/              # Navigation sidebar component
│   ├── Header/               # Top header with user info
│   ├── StatCard/             # KPI stat card component
│   ├── Chart/                # Revenue/clients chart
│   └── NotificationDropdown/ # Notification bell dropdown
├── pages/
│   ├── Overview/             # Dashboard overview page
│   ├── Projects/             # Projects management page
│   └── Profile/              # User profile page
├── assets/
│   ├── images/               # Image placeholders
│   └── logos/                # Logo placeholders
├── styles/
│   └── index.css             # Global reset styles
├── App.jsx                   # Main app with routing
└── main.jsx                  # Entry point

```

## Installation

1. **Clone or extract the project**

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

5. **Preview production build:**
   ```bash
   npm run preview
   ```

## Routes

- `/` - Overview/Dashboard page
- `/projects` - Projects management page
- `/profile` - User profile page

## CSS Modules

All components use CSS Modules to ensure scoped styling:

```javascript
import styles from "./ComponentName.module.css";

export default function Component() {
  return <div className={styles.className}>Content</div>;
}
```

## Responsive Design

The dashboard is fully responsive with breakpoints:
- **Desktop:** Full layout with expanded sidebar
- **Tablet (≤768px):** Collapsed sidebar, adjusted spacing
- **Mobile (≤480px):** Minimal UI, touch-friendly

## Mock Data

The application uses mock data for:
- Project statistics (4 stat cards)
- Recent activities (activity feed)
- Projects list (6 projects with status, deadline, budget)
- Notifications (3 recent notifications)

## Placeholder Assets

Image placeholders are located in `/src/assets/`:
- **Logos:** `/src/assets/logos/logo.png`
- **Avatars/Images:** `/src/assets/images/avatar.png`

Replace these with actual assets:
```javascript
// Look for TODO comments in components
// TODO: Replace with actual logo in /assets/logos/
```

## Code Quality

✅ Features:
- Clean, readable code
- Proper component separation
- No unused imports
- Meaningful variable names
- Semantic HTML
- Accessible markup with ARIA labels
- Console-free (no unused logs)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- Backend API integration
- User authentication
- Real-time data updates
- Export functionality
- Advanced filtering and search
- Dark mode toggle
- Settings page

## License

MIT

## Support

For questions or issues, please refer to the documentation or check the component comments for implementation details.

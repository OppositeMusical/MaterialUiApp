# SideChat - Social Media App

A modern social media application built with React, JavaScript, and Material-UI, similar to Sidechat. This app provides an anonymous social networking experience with features like posting, commenting, upvoting/downvoting, and exploring trending content.

## Features

- 🏠 **Feed/Home Page**: View and interact with posts from the community
- 📝 **Create Posts**: Share your thoughts with text and tags
- 💬 **Comments**: Engage in conversations on posts
- 👍 **Upvote/Downvote**: Vote on posts and influence their visibility
- 🔍 **Explore**: Search posts and browse trending tags
- 👤 **User Profile**: View your posts and statistics
- 🎨 **Material-UI Design**: Clean, modern, and responsive interface
- 🔐 **Authentication UI**: Login page with user management

## Tech Stack

- **React 19.2.0** - Modern UI library
- **Material-UI (MUI) 7.3.4** - Comprehensive component library
- **React Router DOM 7.9.5** - Client-side routing
- **Emotion** - CSS-in-JS styling
- **Webpack 5** - Module bundler
- **Babel** - JavaScript transpiler

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/OppositeMusical/MaterialUiApp.git
cd MaterialUiApp
```

2. Install dependencies:
```bash
npm install
```

### Running the App

**Development Mode:**
```bash
npm start
```
The app will open at http://localhost:3000

**Production Build:**
```bash
npm run build
```
The build output will be in the `dist` directory.

## Project Structure

```
MaterialUiApp/
├── public/
│   └── index.html          # HTML template
├── src/
│   ├── components/         # Reusable components
│   │   ├── Navigation.js   # Top navigation bar
│   │   ├── Post.js         # Post card component
│   │   └── CreatePost.js   # Post creation form
│   ├── pages/             # Page components
│   │   ├── Home.js        # Main feed page
│   │   ├── Explore.js     # Explore/search page
│   │   ├── Profile.js     # User profile page
│   │   └── Login.js       # Login page
│   ├── App.js             # Main app component with routing
│   └── index.js           # App entry point
├── webpack.config.js      # Webpack configuration
├── .babelrc              # Babel configuration
└── package.json          # Project dependencies

```

## Key Features Explained

### Posts
- Anonymous usernames with colorful avatars
- Text content with optional tags
- Timestamp showing relative time
- Upvote/downvote functionality
- Comment system
- Share button

### Feed
- Chronological post display
- Create new posts inline
- Interactive voting
- Expandable comments section

### Explore
- Search functionality for posts and tags
- Trending tags with post counts
- Click tags to filter posts
- Popular posts discovery

### Profile
- User statistics (posts, upvotes, comments)
- Edit profile capability
- View all user posts
- User information display

## Screenshots

### Home Feed
![Home Page](https://github.com/user-attachments/assets/d38bc203-6425-4bad-947a-d869aed2dc51)

### Explore Page
![Explore Page](https://github.com/user-attachments/assets/14f94195-7a4e-4242-97a9-65d89766302c)

### Profile Page
![Profile Page](https://github.com/user-attachments/assets/76a9f6f2-9b4f-4fa1-ab2f-cd129251fa77)

### Comments Feature
![Comments](https://github.com/user-attachments/assets/b0ae7b85-6f16-4080-a4a7-3b94e5a82dea)

## Customization

### Theme
The Material-UI theme can be customized in `src/App.js`:
```javascript
const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
});
```

### Adding New Features
- Backend integration: Replace mock data with API calls
- Real-time updates: Add WebSocket support
- User authentication: Implement actual auth system
- Database: Connect to backend database for persistence
- Notifications: Add real-time notifications
- Media uploads: Support images and videos in posts

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

ISC

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Acknowledgments

- Inspired by Sidechat and similar anonymous social platforms
- Built with Material-UI component library
- Uses React best practices and modern JavaScript

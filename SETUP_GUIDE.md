# MemoMind Setup Guide

## 📋 Complete Setup Instructions

### Step 1: Prerequisites

Before setting up the MemoMind application, ensure you have the following installed:

- **Node.js** (version 16 or higher)
  - Download from: https://nodejs.org/
  - Verify installation: `node --version`

- **npm** (comes with Node.js)
  - Verify installation: `npm --version`

### Step 2: Project Setup

1. **Navigate to the project directory**
   ```bash
   cd memomind-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Access the application**
   - Open your browser
   - Navigate to: `http://localhost:3000`
   - The application should load with the MemoMind interface

### Step 3: Project Structure Overview

```
memomind-app/
├── public/                 # Static files
│   └── vite.svg           # Vite logo
├── src/                   # Source code
│   ├── assets/           # Images, icons
│   ├── components/       # Reusable UI components
│   ├── layouts/          # Layout components
│   ├── pages/            # Page components
│   ├── hooks/            # Custom React hooks
│   ├── api/              # API functions (placeholders)
│   ├── data/             # Dummy data
│   ├── utils/            # Helper functions
│   ├── App.jsx           # Main app component
│   ├── main.jsx          # Entry point
│   └── index.css         # Global styles
├── package.json          # Dependencies and scripts
├── vite.config.js        # Vite configuration
├── index.html            # HTML template
├── .eslintrc.cjs         # ESLint configuration
├── .gitignore            # Git ignore rules
├── README.md             # Project documentation
└── SETUP_GUIDE.md        # This file
```

## 🎯 Available Pages and Routes

### Main Routes

- **`/`** - Redirects to `/new-session`
- **`/new-session`** - File upload page (NewSessionPage)
- **`/session/:id`** - Interactive session page (SessionPage)
- **`/revision/notes`** - Notes listing page (NotesPage)
- **`/revision/mcqs`** - MCQ sets listing page (MCQsPage)
- **`/revision/flashcards`** - Flashcard sets listing page (FlashCardsPage)
- **`/quiz/:id`** - MCQ quiz interface (QuizPage)
- **`/flashcards/:id/study`** - Flashcard study interface (FlashcardPage)

### Navigation Flow

1. **Start**: User lands on `/new-session`
2. **Upload**: User uploads a file and selects session type
3. **Generate**: System processes file and generates content
4. **Study**: User can study with generated materials
5. **Manage**: User can view and manage all created content

## 🎨 UI Design Implementation

### Design Screens Mapped

1. **New Session Page** (`/new-session`)
   - File upload area with drag-and-drop
   - Session type selection (Notes, MCQs, Flashcards)
   - Upload progress indicator

2. **Session Page** (`/session/:id`)
   - Chat-like interface for content generation
   - Message bubbles for user and system messages
   - Follow-up input with action buttons

3. **Quiz Page** (`/quiz/:id`)
   - Question display with multiple choice options
   - Answer selection and submission
   - Progress navigation (1/15 format)
   - Result feedback and explanations

4. **Flashcard Page** (`/flashcards/:id/study`)
   - Front/back card display
   - Show/Hide answer functionality
   - Navigation controls and progress tracking

5. **Notes Page** (`/revision/notes`)
   - Grid layout of note cards
   - Search functionality
   - Note creation and management

6. **MCQs Page** (`/revision/mcqs`)
   - MCQ sets listing with difficulty indicators
   - Quick start buttons for quizzes
   - Search and filter functionality

7. **Flashcards Page** (`/revision/flashcards`)
   - Flashcard sets listing
   - Study session initiation
   - Progress tracking indicators

## 🔧 Configuration Options

### Environment Variables

Create a `.env` file in the root directory:

```env
# API Configuration
REACT_APP_API_URL=http://localhost:3001/api

# Application Configuration
REACT_APP_NAME=MemoMind
REACT_APP_VERSION=1.0.0
```

### Customization

#### Colors and Theme
Edit `src/index.css` to modify:
- Primary colors
- Sidebar styling
- Component themes
- Responsive breakpoints

#### Constants
Update `src/utils/constants.js` for:
- API endpoints
- File upload limits
- UI configuration
- Error messages

## 📊 Dummy Data Structure

### User Data
```javascript
{
  id: 1,
  name: "Bob",
  email: "bob@example.com",
  avatar: null
}
```

### Session Data
```javascript
{
  currentSession: {
    id: "session_001",
    type: "notes",
    status: "generating",
    progress: 75,
    content: "generating notes..."
  }
}
```

### Notes Data
```javascript
{
  id: 1,
  title: "Biology Notes - Cell Structure",
  content: "Cell structure is the fundamental concept...",
  createdAt: "2024-01-20T10:00:00Z",
  tags: ["biology", "cell", "structure"]
}
```

## 🔌 API Integration Guide

### Current State
All API functions are placeholder implementations in `src/api/` directory.

### Integration Steps

1. **Replace Placeholder Functions**
   ```javascript
   // Before (placeholder)
   export const notesAPI = {
     getNotes: async () => {
       // TODO: Replace with real API call
       return dummyData;
     }
   };

   // After (real implementation)
   export const notesAPI = {
     getNotes: async () => {
       const response = await fetch('/api/notes');
       return response.json();
     }
   };
   ```

2. **Add Error Handling**
   ```javascript
   export const notesAPI = {
     getNotes: async () => {
       try {
         const response = await fetch('/api/notes');
         if (!response.ok) throw new Error('Failed to fetch notes');
         return response.json();
       } catch (error) {
         console.error('Error fetching notes:', error);
         throw error;
       }
     }
   };
   ```

3. **Update Components**
   Replace dummy data imports with API calls:
   ```javascript
   // Before
   import { notesData } from '../data/dummyData';

   // After
   import { notesAPI } from '../api/notes';
   ```

### API Endpoints Structure

```
/api/
├── auth/
│   ├── login
│   ├── logout
│   ├── register
│   └── profile
├── sessions/
│   ├── GET    /sessions
│   ├── POST   /sessions
│   ├── GET    /sessions/:id
│   ├── PUT    /sessions/:id
│   └── DELETE /sessions/:id
├── notes/
│   ├── GET    /notes
│   ├── POST   /notes
│   ├── GET    /notes/:id
│   ├── PUT    /notes/:id
│   └── DELETE /notes/:id
├── mcqs/
│   ├── GET    /mcqs
│   ├── POST   /mcqs
│   └── POST   /mcqs/:id/submit
└── flashcards/
    ├── GET    /flashcards
    ├── POST   /flashcards
    └── GET    /flashcards/:id/progress
```

## 🚀 Deployment Instructions

### Build for Production

```bash
npm run build
```

### Deploy to Static Hosting

#### Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

#### Netlify
1. Build the project: `npm run build`
2. Upload the `dist` folder to Netlify
3. Configure redirects for SPA routing

#### GitHub Pages
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json:
   ```json
   "homepage": "https://username.github.io/memomind-app",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```
3. Deploy: `npm run deploy`

## 🐛 Troubleshooting

### Common Issues

1. **Port 3000 already in use**
   ```bash
   # Kill process using port 3000
   npx kill-port 3000
   
   # Or change port in vite.config.js
   server: { port: 3001 }
   ```

2. **Dependencies not installing**
   ```bash
   # Clear npm cache
   npm cache clean --force
   
   # Delete node_modules and reinstall
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **Build errors**
   ```bash
   # Check for linting errors
   npm run lint
   
   # Fix auto-fixable issues
   npm run lint -- --fix
   ```

4. **Component not rendering**
   - Check browser console for errors
   - Verify import paths
   - Ensure components are properly exported

### Development Tips

1. **Use Browser DevTools**
   - React Developer Tools extension
   - Network tab for API calls
   - Console for debugging

2. **Hot Reload**
   - Changes to components automatically reload
   - Check for syntax errors in console

3. **Testing Different Data**
   - Modify `src/data/dummyData.js`
   - Test various scenarios and edge cases

## 📝 Next Steps

### For Backend Integration

1. **Set up authentication**
   - Implement login/logout flow
   - Add protected routes
   - Handle token management

2. **File upload functionality**
   - Integrate with file storage service
   - Add progress tracking
   - Handle file validation

3. **Content generation**
   - Connect to AI services
   - Implement real-time updates
   - Add error handling

4. **Data persistence**
   - Replace dummy data with API calls
   - Add loading states
   - Implement caching

### For Enhancement

1. **Add new features**
   - User profiles
   - Study analytics
   - Collaborative features
   - Mobile responsiveness

2. **Improve UX**
   - Add animations
   - Implement dark mode
   - Add keyboard shortcuts
   - Improve accessibility

3. **Performance optimization**
   - Code splitting
   - Lazy loading
   - Image optimization
   - Bundle analysis

---

**Happy coding! 🚀**

For any issues or questions, refer to the main README.md file or check the component documentation in the source code.

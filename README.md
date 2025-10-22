# MemoMind - Study Smart Application

A modern React.js application for effective learning and study management. MemoMind provides tools for creating notes, generating MCQs, and studying with flashcards.

## 🚀 Features

- **File Upload**: Upload documents to generate study materials
- **Notes Management**: Create, edit, and organize study notes
- **MCQ Generation**: Generate and take multiple choice questions
- **Flashcard System**: Create and study with flashcards
- **Interactive Sessions**: Chat-like interface for content generation
- **Responsive Design**: Clean, modern UI with purple theme

## 📁 Project Structure

```
src/
├── assets/        # Images, icons, and static files
├── components/    # Reusable UI components
│   ├── Button.jsx
│   ├── Card.jsx
│   ├── ChatBubble.jsx
│   ├── FileUpload.jsx
│   ├── Input.jsx
│   └── ProgressBar.jsx
├── pages/         # Complete page layouts
│   ├── NewSessionPage.jsx
│   ├── SessionPage.jsx
│   ├── QuizPage.jsx
│   ├── FlashcardPage.jsx
│   ├── NotesPage.jsx
│   ├── MCQsPage.jsx
│   └── FlashCardsPage.jsx
├── layouts/       # Layout components
│   ├── MainLayout.jsx
│   ├── Sidebar.jsx
│   └── Header.jsx
├── hooks/         # Custom React hooks
├── api/           # API functions (placeholder)
│   ├── auth.js
│   ├── sessions.js
│   ├── notes.js
│   ├── mcqs.js
│   └── flashcards.js
├── data/          # Dummy data for development
│   └── dummyData.js
├── utils/         # Helper functions
│   ├── helpers.js
│   └── constants.js
├── App.jsx        # Main application component
└── main.jsx       # Application entry point
```

## 🛠️ Setup Instructions

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Clone or download the project**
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

4. **Open your browser**
   Navigate to `http://localhost:3000` to view the application.

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎨 Design Implementation

The application implements the following UI screens from the design:

1. **New Session Page** - File upload interface
2. **Session Page** - Chat-like interaction for content generation
3. **Quiz Page** - Multiple choice question interface
4. **Flashcard Page** - Flashcard study interface
5. **Notes Page** - Notes listing and management
6. **MCQs Page** - MCQ sets listing
7. **Flashcards Page** - Flashcard sets listing

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
REACT_APP_API_URL=http://localhost:3001/api
```

### Customization

- **Colors**: Modify CSS variables in `src/index.css`
- **Constants**: Update values in `src/utils/constants.js`
- **API Endpoints**: Replace placeholder functions in `src/api/`

## 📊 Dummy Data

The application uses dummy data located in `src/data/dummyData.js`:

- User information
- Navigation items
- Session data
- Notes, MCQs, and flashcards
- Chat messages

## 🔌 API Integration

### Replacing Dummy Data

To integrate with a real backend:

1. **Update API functions** in `src/api/` directory
2. **Replace dummy data imports** with API calls
3. **Add error handling** for network requests
4. **Implement authentication** flow

### Example API Integration

```javascript
// Replace in src/api/notes.js
export const notesAPI = {
  getNotes: async () => {
    // TODO: Replace with real API call once backend is ready
    const response = await fetch('/api/notes');
    return response.json();
  }
};
```

## 🎯 Key Components

### Layout Components
- **MainLayout**: Main dashboard layout wrapper
- **Sidebar**: Left navigation panel with MemoMind branding
- **Header**: Top user information bar

### Reusable Components
- **Button**: Consistent button styling
- **Card**: Content display cards
- **FileUpload**: Drag-and-drop file upload
- **ChatBubble**: Message display for sessions
- **ProgressBar**: Upload and progress indicators

### Page Components
- **NewSessionPage**: Initial upload screen
- **SessionPage**: Interactive content generation
- **QuizPage**: MCQ interface
- **FlashcardPage**: Flashcard study interface
- **NotesPage**: Notes management
- **MCQsPage**: MCQ sets listing
- **FlashCardsPage**: Flashcard sets listing

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

### Deploy to Static Hosting

The application can be deployed to:
- Vercel
- Netlify
- GitHub Pages
- AWS S3
- Any static hosting service

## 🐛 Troubleshooting

### Common Issues

1. **Port already in use**: Change the port in `vite.config.js`
2. **Dependencies not installing**: Clear npm cache and try again
3. **Build errors**: Check for TypeScript/ESLint errors

### Development Tips

- Use browser dev tools for debugging
- Check console for API call logs
- Modify dummy data for testing different scenarios

## 📝 TODO for Backend Integration

1. Replace all API placeholder functions with real implementations
2. Add proper error handling and loading states
3. Implement authentication and authorization
4. Add file upload functionality
5. Integrate with content generation services
6. Add real-time updates for sessions
7. Implement data persistence

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

---

**MemoMind** - Study Smart, Learn Better! 🧠✨
"# MemoMind" 

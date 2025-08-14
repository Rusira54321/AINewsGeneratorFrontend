# 🚀 AI News Generator Frontend

A modern, blazing-fast React frontend built with **Vite** for the AI News Generator application.

## ✨ Features

- 🎯 **AI-Powered News Generation** - Submit topics and generate news articles
- 📱 **Responsive Design** - Works perfectly on all devices
- 🎨 **Modern UI/UX** - Beautiful glassmorphism design with smooth animations
- 📥 **PDF Management** - Download and manage generated articles
- ⚡ **Lightning Fast** - Built with Vite for instant hot reload
- 🔄 **Real-time Updates** - Live status updates and error handling

## 🛠️ Tech Stack

- **React 18** - Latest React with hooks and modern patterns
- **Vite** - Ultra-fast build tool and dev server
- **Axios** - HTTP client for API communication
- **Lucide React** - Beautiful, customizable icons
- **CSS3** - Modern CSS with custom properties and animations

## 🚀 Quick Start

### Prerequisites

- **Node.js** (version 16 or higher)
- **npm** or **yarn**
- **FastAPI backend** running on `http://localhost:8000`

### Installation

1. **Navigate to the frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:5173`

## 📁 Project Structure

```
frontend/
├── public/
│   └── index.html          # Main HTML file
├── src/
│   ├── App.jsx             # Main React component
│   ├── App.css             # Component styles
│   ├── main.jsx            # Application entry point
│   └── index.css           # Global styles
├── package.json             # Dependencies and scripts
├── vite.config.js          # Vite configuration
└── README.md               # This file
```

## 🎨 Design Features

### **Modern UI Elements**
- **Glassmorphism** - Translucent cards with backdrop blur
- **Gradient Backgrounds** - Beautiful color transitions
- **Smooth Animations** - Hover effects and transitions
- **Icon Integration** - Lucide React icons throughout

### **Responsive Design**
- **Mobile-First** approach
- **Flexbox Layout** for perfect alignment
- **CSS Grid** for complex layouts
- **Media Queries** for all screen sizes

### **Color Scheme**
- **Primary**: Indigo (#6366f1)
- **Success**: Emerald (#10b981)
- **Error**: Red (#ef4444)
- **Neutral**: Gray scale with proper contrast

## 🔧 Configuration

### **Vite Configuration**
The app uses Vite with:
- **React Plugin** for JSX support
- **Proxy Configuration** for API calls
- **Hot Module Replacement** for instant updates

### **API Integration**
- **Base URL**: `http://localhost:8000`
- **Proxy**: `/api/*` routes are proxied to the backend
- **Endpoints**: 
  - `POST /api/generate-news` - Generate article
  - `GET /api/list-pdfs` - List available PDFs
  - `GET /api/download-pdf/{filename}` - Download PDF

## 📱 Usage

### **1. Generate News Article**
1. Enter a topic in the input field
2. Optionally modify the current year
3. Click "Generate News" button
4. Wait for AI processing
5. Download the generated PDF

### **2. Manage Articles**
- View all available PDFs
- Download any article from the list
- Articles auto-refresh after generation

## 🚀 Build & Deploy

### **Development**
```bash
npm run dev          # Start dev server
npm run lint         # Run ESLint
```

### **Production**
```bash
npm run build        # Build for production
npm run preview      # Preview production build
```

### **Deployment**
The `build` folder contains optimized files ready for:
- **Netlify** - Drag and drop deployment
- **Vercel** - Git-based deployment
- **AWS S3** - Static hosting
- **Any static host** - Traditional web hosting

## 🎯 Customization

### **Styling**
- Modify `src/App.css` for component styles
- Edit `src/index.css` for global styles
- Use CSS custom properties for easy theming

### **Functionality**
- Edit `src/App.jsx` for component logic
- Add new features by extending existing components
- Integrate additional APIs as needed

## 🔍 Troubleshooting

### **Common Issues**

1. **"Module not found" errors**
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

2. **API connection errors**
   - Ensure backend is running on port 8000
   - Check proxy configuration in `vite.config.js`
   - Verify API endpoints are accessible

3. **Build errors**
   - Clear cache: `npm run build --force`
   - Check Node.js version compatibility
   - Verify all dependencies are installed

### **Getting Help**

If you encounter issues:
1. Check browser console for errors
2. Verify backend API is running
3. Check network tab for failed requests
4. Ensure environment variables are set

## 🌟 Performance Features

- **Code Splitting** - Automatic route-based splitting
- **Tree Shaking** - Unused code elimination
- **Minification** - Production build optimization
- **Lazy Loading** - Components loaded on demand

## 📊 Browser Support

- **Chrome** 90+
- **Firefox** 88+
- **Safari** 14+
- **Edge** 90+

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is part of the AI News Generator system.

## 🙏 Acknowledgments

- **Vite** team for the amazing build tool
- **React** team for the incredible framework
- **Lucide** team for the beautiful icons
- **CrewAI** for the AI backend integration

---

**Happy coding! 🎉**

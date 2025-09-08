# 12-Day Web Development Bootcamp

A comprehensive, interactive learning platform for mastering web development fundamentals. This bootcamp takes students from absolute beginner to intermediate level in HTML, CSS, JavaScript, and introduces React concepts with deployment strategies.

## 🎯 Course Overview

This bootcamp is designed for students with basic computer literacy who want to learn web development. Over 12 days, students will build a solid foundation in:

- **HTML5**: Semantic markup, forms, tables, and accessibility
- **CSS3**: Modern styling, layouts (Flexbox & Grid), responsive design
- **JavaScript**: ES6+ fundamentals, DOM manipulation, event handling
- **React**: Component basics and modern development workflow
- **Deployment**: GitHub Pages, Netlify, and production best practices

## 🚀 Features

### Interactive Learning Experience
- **Live Code Editor**: Monaco Editor with real-time preview using sandboxed iframes
- **Progress Tracking**: LocalStorage-based progress with charts and statistics
- **Gamification**: Points, badges, and achievements for completed lessons
- **Timer System**: Pomodoro-style focus timers with time tracking
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices

### Comprehensive Content
- **Theory Sections**: Detailed explanations with code examples
- **Practical Exercises**: Hands-on coding with live preview
- **Homework Assignments**: Real-world projects with rubrics
- **Quizzes**: Knowledge assessment with immediate feedback
- **Flowcharts**: Visual learning with Mermaid.js diagrams
- **Teacher Notes**: Instructor guidance and common pitfalls

### Modern Development Stack
- **React + Vite**: Fast development and build process
- **TailwindCSS**: Utility-first CSS framework
- **Monaco Editor**: VS Code-like editing experience
- **Chart.js**: Beautiful progress visualization
- **Framer Motion**: Smooth animations and transitions
- **LocalStorage**: Client-side data persistence

## 📚 Daily Curriculum

### Week 1: Foundations
- **Day 1**: Web & HTML Basics - Internet fundamentals and semantic HTML
- **Day 2**: HTML Tags & Structure - Forms, tables, and document structure
- **Day 3**: Forms & Tables - Interactive elements and data presentation
- **Day 4**: CSS Basics - Styling fundamentals and selectors
- **Day 5**: CSS Layouts - Box model, Flexbox, and CSS Grid
- **Day 6**: Introduction to JavaScript - Variables, functions, and DOM basics

### Week 2: Advanced Concepts
- **Day 7**: JavaScript Functions & Logic - Control flow and advanced functions
- **Day 8**: DOM Manipulation & Events - Interactive web pages
- **Day 9**: Advanced JavaScript - Arrays, objects, and modern ES6+ features
- **Day 10**: Data Storage & APIs - LocalStorage and external data
- **Day 11**: React Introduction - Components, props, and modern development
- **Day 12**: Final Project & Deployment - Complete project with deployment

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 18+ and npm
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Text editor (VS Code recommended)

### Quick Start
```bash
# Clone the repository
git clone https://github.com/your-username/web-dev-bootcamp.git
cd web-dev-bootcamp

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Environment Setup
The application runs entirely in the browser with no backend required. All data is stored locally using the browser's LocalStorage API.

## 🎨 Customization & Branding

### Theme Configuration
The app uses CSS custom properties for easy theming:

```css
:root {
  --brand-primary: #0ea5a4;    /* Teal primary color */
  --brand-accent: #ffb703;     /* Yellow/orange accent */
  --bg-dark: #0f172a;         /* Dark background */
  --bg-light: #f8fafc;        /* Light background */
}
```

### Content Customization
- Modify lesson content in `src/data/lessons.js`
- Update branding assets in `public/assets/`
- Customize styling in component CSS files

## 📖 Usage Guide

### For Students
1. **Start Learning**: Begin with Day 1 and progress sequentially
2. **Track Progress**: Use the dashboard to monitor your advancement
3. **Practice Coding**: Use the live IDE for hands-on experience
4. **Complete Assignments**: Finish homework and quizzes for each day
5. **Build Projects**: Apply your skills in practical projects

### For Instructors
1. **Presentation Mode**: Use the presenter toggle for classroom display
2. **Teacher Notes**: Access instructor guidance for each lesson
3. **Progress Monitoring**: Track student progress through the dashboard
4. **Customization**: Adapt content to your teaching style and curriculum

### Key Features Usage

#### Live Code Editor
- **Multi-file Support**: Edit HTML, CSS, and JavaScript simultaneously
- **Real-time Preview**: See changes instantly in the sandboxed iframe
- **Auto-save**: Code is automatically saved to localStorage
- **Export**: Download your projects as files

#### Progress System
- **Completion Tracking**: Mark sections as complete to earn progress
- **Time Tracking**: Monitor time spent on each lesson
- **Badges**: Earn achievements for milestones
- **Statistics**: View detailed progress charts and analytics

#### Timer System
- **Focus Sessions**: Use preset timers for different activities
- **Pomodoro Technique**: Built-in break reminders
- **Time Logging**: Automatic tracking of study time
- **Custom Timers**: Set your own focus periods

## 🚀 Deployment

### GitHub Pages
```bash
# Build the project
npm run build

# Deploy to GitHub Pages
npm run deploy:github
```

### Netlify
1. **Drag & Drop**: Upload the `dist` folder to Netlify
2. **Git Integration**: Connect your repository for automatic deployments
3. **Build Settings**: 
   - Build command: `npm run build`
   - Publish directory: `dist`

### Custom Hosting
Upload the contents of the `dist` folder to any static hosting service.

## 🧪 Testing

### Running Tests
```bash
# Run unit tests
npm run test

# Run tests with coverage
npm run test:coverage

# Run E2E tests
npm run test:e2e
```

### Browser Compatibility
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Mobile Testing
The application is fully responsive and tested on:
- iOS Safari
- Android Chrome
- Various tablet sizes

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### Development Workflow
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

### Code Standards
- Use ESLint and Prettier for code formatting
- Follow React best practices
- Write meaningful commit messages
- Add JSDoc comments for functions

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Monaco Editor**: VS Code editing experience in the browser
- **Mermaid.js**: Beautiful diagram generation
- **Chart.js**: Flexible charting library
- **Pexels**: High-quality stock photos
- **React Community**: Inspiration and best practices

## 📞 Support

- **Documentation**: Check the [Wiki](https://github.com/your-username/web-dev-bootcamp/wiki)
- **Issues**: Report bugs on [GitHub Issues](https://github.com/your-username/web-dev-bootcamp/issues)
- **Discussions**: Join the [GitHub Discussions](https://github.com/your-username/web-dev-bootcamp/discussions)
- **Email**: Contact us at support@webdevbootcamp.com

## 🗺️ Roadmap

### Upcoming Features
- [ ] Advanced React concepts (Hooks, Context, State Management)
- [ ] Backend integration tutorials (Node.js, APIs)
- [ ] Database concepts (SQL, NoSQL)
- [ ] Advanced deployment strategies (Docker, CI/CD)
- [ ] Mobile app development introduction
- [ ] Performance optimization techniques

### Version History
- **v1.0.0**: Initial release with 12-day curriculum
- **v1.1.0**: Added dark mode and accessibility improvements
- **v1.2.0**: Enhanced mobile experience and PWA features

---

**Built with ❤️ for aspiring web developers**

*This bootcamp represents hundreds of hours of curriculum development, designed to provide the most effective learning experience for web development fundamentals.*
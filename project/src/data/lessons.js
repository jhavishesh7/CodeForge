export const lessons = [
  {
    id: 1,
    title: "Web & HTML Basics",
    goal: "Understand how the web works and create your first HTML page",
    difficulty: "Beginner",
    estimatedTime: "60 minutes",
    checklist: [
      "Learn about HTTP and browsers",
      "Create first HTML document",
      "Use semantic HTML elements",
      "Understand DOM structure"
    ],
    theory: [
      {
        title: "How the Web Works",
        content: "The internet is a global network of computers, while the World Wide Web (WWW) is a system of documents and resources that runs on top of the internet. When you type a URL in your browser, several things happen: DNS (Domain Name System) translates the human-readable domain name into an IP address, your browser sends an HTTP request to that server, the server processes the request and sends back HTML, CSS, and JavaScript files, and finally your browser renders these files into the webpage you see.",
        keyPoints: [
          "Internet vs WWW: Internet is the network infrastructure, WWW is the information system",
          "HTTP: The protocol browsers use to request web pages",
          "DNS: Translates domain names to IP addresses",
          "Browser rendering: Parse → DOM → Render tree → Layout → Paint"
        ]
      },
      {
        title: "HTML Fundamentals",
        content: "HTML (HyperText Markup Language) provides the structure of web pages. It uses elements (tags) to mark up content and give it meaning. HTML5 introduced semantic elements that describe the purpose of content, making pages more accessible and SEO-friendly.",
        codeExample: {
          code: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My First Page</title>
  </head>
  <body>
    <header>
      <h1>Welcome to My Website</h1>
    </header>
    <main>
      <p>This is my first webpage with semantic HTML!</p>
    </main>
  </body>
</html>`,
          language: "html",
          explanation: "The DOCTYPE declares HTML5, lang helps accessibility tools, meta charset ensures proper text encoding, viewport meta tag is crucial for mobile responsiveness, and semantic elements like header and main provide meaning to the content structure."
        },
        keyPoints: [
          "HTML provides structure, CSS provides style, JavaScript provides behavior",
          "Semantic elements improve accessibility and SEO",
          "Meta tags control how browsers and search engines handle your page",
          "Proper indentation makes HTML readable and maintainable"
        ]
      }
    ],
    practical: {
      instructions: "Create a complete HTML page with proper structure, semantic elements, and meta tags.",
      defaultCode: {
        html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My Portfolio</title>
</head>
<body>
  <header>
    <h1>John Doe</h1>
    <nav>
      <ul>
        <li><a href="#about">About</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  </header>
  
  <main>
    <section id="about">
      <h2>About Me</h2>
      <p>I'm learning web development!</p>
    </section>
    
    <section id="projects">
      <h2>My Projects</h2>
      <p>Coming soon...</p>
    </section>
  </main>
  
  <footer>
    <p>&copy; 2025 John Doe</p>
  </footer>
</body>
</html>`,
        css: `body {
  font-family: 'Arial', sans-serif;
  line-height: 1.6;
  margin: 0;
  padding: 20px;
  background-color: #f4f4f4;
}

header {
  background: #333;
  color: white;
  padding: 20px;
  margin-bottom: 20px;
}

nav ul {
  list-style: none;
  padding: 0;
}

nav ul li {
  display: inline;
  margin-right: 20px;
}

nav a {
  color: white;
  text-decoration: none;
}

section {
  background: white;
  padding: 20px;
  margin-bottom: 20px;
  border-radius: 5px;
}`,
        js: `// Add some interactivity
document.addEventListener('DOMContentLoaded', function() {
  console.log('Page loaded successfully!');
  
  // Smooth scrolling for navigation links
  const links = document.querySelectorAll('nav a');
  links.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href').substring(1);
      const targetSection = document.getElementById(targetId);
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
});`
      },
      hints: [
        "Use semantic HTML elements like header, main, section, and footer",
        "Include proper meta tags for mobile responsiveness",
        "Make sure all images have alt attributes",
        "Use meaningful heading hierarchy (h1, h2, h3)"
      ],
      challenges: [
        "Add a contact form with proper labels",
        "Include a table showing your skills",
        "Add microdata for SEO enhancement"
      ]
    },
    homework: {
      description: "Build a complete personal profile page using semantic HTML with proper structure and accessibility features.",
      tasks: [
        {
          title: "Create HTML Structure",
          description: "Build a complete HTML page with header, navigation, main content, and footer sections.",
          requirements: [
            "Use DOCTYPE html and proper html structure",
            "Include all necessary meta tags",
            "Use semantic HTML5 elements",
            "Ensure proper heading hierarchy"
          ]
        },
        {
          title: "Add Content Sections",
          description: "Include at least 3 main content sections with meaningful content.",
          requirements: [
            "About section with personal information",
            "Skills or interests section",
            "Contact information section",
            "Use appropriate HTML elements for each content type"
          ]
        },
        {
          title: "Validate and Test",
          description: "Ensure your HTML is valid and accessible.",
          requirements: [
            "Validate HTML using W3C validator",
            "Test with browser developer tools",
            "Check that all links work properly",
            "Ensure page is readable without CSS"
          ]
        }
      ],
      rubric: {
        "HTML Structure (40%)": "Proper use of semantic elements and document structure",
        "Content Quality (30%)": "Meaningful, well-organized content",
        "Accessibility (20%)": "Proper labels, alt text, and semantic markup",
        "Code Quality (10%)": "Clean, well-formatted, commented code"
      },
      hints: [
        "Start with the basic HTML5 template",
        "Use semantic elements to give meaning to your content",
        "Test your page in different browsers",
        "Make sure your HTML validates"
      ]
    },
    quiz: {
      questions: [
        {
          question: "What does DOCTYPE html do?",
          options: [
            "Declares the document as HTML5",
            "Sets the page title",
            "Links external CSS",
            "Creates a comment"
          ],
          correct: "Declares the document as HTML5",
          explanation: "DOCTYPE html tells the browser to render the page in HTML5 standards mode, ensuring consistent behavior across different browsers."
        },
        {
          question: "Why is the viewport meta tag important?",
          options: [
            "It makes the page load faster",
            "It ensures proper mobile display",
            "It improves SEO rankings",
            "It enables JavaScript"
          ],
          correct: "It ensures proper mobile display",
          explanation: "The viewport meta tag controls how the page is displayed on mobile devices, ensuring it renders at the correct scale and width."
        },
        {
          question: "What's the difference between <div> and <section>?",
          options: [
            "No difference, they're identical",
            "div is for styling, section has semantic meaning",
            "section is deprecated in HTML5",
            "div is only for mobile layouts"
          ],
          correct: "div is for styling, section has semantic meaning",
          explanation: "The <section> element represents a distinct section of content with semantic meaning, while <div> is a generic container primarily used for styling and layout."
        },
        {
          question: "How do you open browser developer tools?",
          options: [
            "Ctrl+Shift+I or F12",
            "Alt+Tab",
            "Ctrl+Alt+Delete",
            "Right-click and select 'View Source'"
          ],
          correct: "Ctrl+Shift+I or F12",
          explanation: "Developer tools can be opened using Ctrl+Shift+I (or Cmd+Option+I on Mac), F12, or by right-clicking and selecting 'Inspect Element'."
        }
      ]
    },
    flowchart: `
graph TD
    A[Browser] -->|1. DNS Lookup| B[Server]
    B -->|2. HTTP Request| C[Web Server]
    C -->|3. HTML Response| D[Browser]
    D -->|4. Parse HTML| E[DOM Tree]
    E -->|5. Apply CSS| F[Render Tree]
    F -->|6. Layout| G[Paint]
    G -->|7. Display| H[Webpage]
    
    style A fill:#e1f5fe
    style H fill:#c8e6c9
`,
    teacherNotes: {
      demoSteps: [
        "Open browser developer tools and show the Elements panel",
        "Demonstrate how to inspect HTML elements",
        "Show the difference between View Source and Inspect Element",
        "Create a simple HTML file in a text editor",
        "Open the HTML file in a browser",
        "Make changes and refresh to see updates"
      ],
      commonPitfalls: [
        "Forgetting to close HTML tags",
        "Not including the viewport meta tag",
        "Using div instead of semantic elements",
        "Improper heading hierarchy (skipping levels)",
        "Missing alt attributes on images"
      ],
      timing: "15 minutes theory, 30 minutes hands-on practice, 15 minutes Q&A",
      extensions: [
        "Introduce HTML validation tools",
        "Explore accessibility testing with screen readers",
        "Show browser compatibility differences",
        "Demonstrate responsive design testing tools"
      ]
    }
  },
  
  {
    id: 2,
    title: "HTML Tags & Structure",
    goal: "Master essential HTML elements and semantic page structure",
    difficulty: "Beginner",
    estimatedTime: "75 minutes",
    checklist: [
      "Learn about headings, paragraphs, and lists",
      "Understand links and images",
      "Use semantic HTML5 elements",
      "Create proper document structure"
    ],
    theory: [
      {
        title: "Essential HTML Elements",
        content: "HTML elements are the building blocks of web pages. Each element serves a specific purpose and should be chosen based on meaning, not appearance. Headings (h1-h6) create document hierarchy, paragraphs (p) contain text blocks, and lists (ul, ol, dl) organize related items. The key is semantic markup - using elements that describe the content's purpose rather than just its visual appearance.",
        codeExample: {
          code: `<article>
  <header>
    <h1>The Future of Web Development</h1>
    <p>Published on <time datetime="2025-01-01">January 1, 2025</time></p>
  </header>
  
  <p>Web development continues to evolve rapidly, with new tools and techniques emerging regularly.</p>
  
  <h2>Key Trends</h2>
  <ul>
    <li>Progressive Web Apps (PWAs)</li>
    <li>Jamstack Architecture</li>
    <li>AI-Powered Development Tools</li>
  </ul>
  
  <p>For more information, visit our <a href="/resources" rel="noopener">resources page</a>.</p>
</article>`,
          language: "html",
          explanation: "This example demonstrates semantic markup: article for the main content, header for introductory content, time element for dates, proper heading hierarchy, and the rel='noopener' attribute for security when opening links in new tabs."
        },
        keyPoints: [
          "Use headings (h1-h6) to create document outline and hierarchy",
          "Choose elements based on meaning, not appearance",
          "Lists organize related content: ul for unordered, ol for ordered",
          "Links (a) connect pages and should include descriptive text"
        ]
      },
      {
        title: "Semantic HTML5 Elements",
        content: "HTML5 introduced semantic elements that provide meaning and structure to web content. These elements make pages more accessible to screen readers and other assistive technologies, improve SEO, and make code more readable for developers. Elements like header, nav, main, article, section, aside, and footer replace generic div elements with meaningful alternatives.",
        codeExample: {
          code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Semantic Structure Example</title>
</head>
<body>
  <header role="banner">
    <nav role="navigation">
      <ul>
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#services">Services</a></li>
      </ul>
    </nav>
  </header>
  
  <main role="main">
    <article>
      <header>
        <h1>Article Title</h1>
      </header>
      <section>
        <h2>Section Heading</h2>
        <p>Section content goes here.</p>
      </section>
    </article>
    
    <aside role="complementary">
      <h2>Related Links</h2>
      <ul>
        <li><a href="/related-1">Related Article 1</a></li>
        <li><a href="/related-2">Related Article 2</a></li>
      </ul>
    </aside>
  </main>
  
  <footer role="contentinfo">
    <p>&copy; 2025 Company Name</p>
  </footer>
</body>
</html>`,
          language: "html",
          explanation: "This example shows proper semantic structure with ARIA roles for additional accessibility. The header contains navigation, main holds primary content, article contains standalone content, aside has supplementary content, and footer contains site information."
        },
        keyPoints: [
          "header: Introductory content or navigation aids",
          "nav: Navigation links for the site or page section",
          "main: Primary content of the document",
          "article: Self-contained, redistributable content",
          "section: Thematic grouping of content with a heading",
          "aside: Content tangentially related to surrounding content",
          "footer: Information about the containing element"
        ]
      }
    ],
    practical: {
      instructions: "Build a complete blog-style page using semantic HTML5 elements with proper structure, navigation, and content organization.",
      defaultCode: {
        html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Tech Blog - Latest Articles</title>
  <meta name="description" content="Latest articles about web development and technology">
</head>
<body>
  <header>
    <div class="logo">
      <h1>TechBlog</h1>
    </div>
    <nav>
      <ul>
        <li><a href="#home">Home</a></li>
        <li><a href="#articles">Articles</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  </header>

  <main>
    <section id="featured">
      <h2>Featured Article</h2>
      <article>
        <header>
          <h3>Getting Started with HTML5 Semantic Elements</h3>
          <p>By <strong>Jane Developer</strong> on <time datetime="2025-01-15">January 15, 2025</time></p>
        </header>
        <p>Learn how to structure your web pages using HTML5 semantic elements for better accessibility and SEO.</p>
        <footer>
          <p>Tags: <a href="#html">HTML5</a>, <a href="#accessibility">Accessibility</a>, <a href="#seo">SEO</a></p>
        </footer>
      </article>
    </section>

    <section id="articles">
      <h2>Recent Articles</h2>
      <article>
        <h3>CSS Grid vs Flexbox: When to Use Which</h3>
        <p>Understanding the differences and use cases for CSS Grid and Flexbox layouts.</p>
        <a href="#read-more">Read more</a>
      </article>
      
      <article>
        <h3>JavaScript ES2024: New Features</h3>
        <p>Explore the latest JavaScript features and how they improve development workflow.</p>
        <a href="#read-more">Read more</a>
      </article>
    </section>

    <aside>
      <h2>Popular Tags</h2>
      <ul>
        <li><a href="#javascript">JavaScript</a></li>
        <li><a href="#css">CSS</a></li>
        <li><a href="#html">HTML</a></li>
        <li><a href="#react">React</a></li>
      </ul>
      
      <section>
        <h2>Newsletter</h2>
        <form>
          <label for="email">Subscribe to our newsletter:</label>
          <input type="email" id="email" name="email" placeholder="your@email.com" required>
          <button type="submit">Subscribe</button>
        </form>
      </section>
    </aside>
  </main>

  <footer>
    <div>
      <h3>About TechBlog</h3>
      <p>We share the latest insights and tutorials about web development.</p>
    </div>
    <div>
      <h3>Connect</h3>
      <ul>
        <li><a href="#twitter" rel="external">Twitter</a></li>
        <li><a href="#linkedin" rel="external">LinkedIn</a></li>
        <li><a href="#github" rel="external">GitHub</a></li>
      </ul>
    </div>
    <div>
      <p>&copy; 2025 TechBlog. All rights reserved.</p>
    </div>
  </footer>
</body>
</html>`,
        css: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  line-height: 1.6;
  color: #333;
  background-color: #f8f9fa;
}

header {
  background: #2c3e50;
  color: white;
  padding: 1rem 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
  padding-left: 2rem;
  padding-right: 2rem;
}

.logo h1 {
  font-size: 2rem;
  font-weight: bold;
}

nav ul {
  display: flex;
  list-style: none;
  gap: 2rem;
}

nav a {
  color: white;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s;
}

nav a:hover {
  color: #3498db;
}

main {
  max-width: 1200px;
  margin: 2rem auto;
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 2rem;
  padding: 0 2rem;
}

section {
  background: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  margin-bottom: 2rem;
}

article {
  border-bottom: 1px solid #eee;
  padding-bottom: 1.5rem;
  margin-bottom: 1.5rem;
}

article:last-child {
  border-bottom: none;
  margin-bottom: 0;
}

h2 {
  color: #2c3e50;
  margin-bottom: 1rem;
}

h3 {
  color: #34495e;
  margin-bottom: 0.5rem;
}

time {
  color: #7f8c8d;
  font-size: 0.9rem;
}

aside {
  background: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  height: fit-content;
}

aside ul {
  list-style: none;
}

aside li {
  margin-bottom: 0.5rem;
}

aside a {
  color: #3498db;
  text-decoration: none;
}

aside a:hover {
  text-decoration: underline;
}

form {
  margin-top: 1rem;
}

label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
}

input[type="email"] {
  width: 100%;
  padding: 0.5rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  margin-bottom: 1rem;
}

button {
  background: #3498db;
  color: white;
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 500;
}

button:hover {
  background: #2980b9;
}

footer {
  background: #34495e;
  color: white;
  padding: 2rem 0;
  margin-top: 3rem;
}

footer > div {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  padding: 0 2rem;
}

footer h3 {
  color: #ecf0f1;
  margin-bottom: 1rem;
}

footer ul {
  list-style: none;
}

footer li {
  margin-bottom: 0.5rem;
}

footer a {
  color: #bdc3c7;
  text-decoration: none;
}

footer a:hover {
  color: #ecf0f1;
}

@media (max-width: 768px) {
  header {
    flex-direction: column;
    gap: 1rem;
  }
  
  nav ul {
    gap: 1rem;
  }
  
  main {
    grid-template-columns: 1fr;
  }
}`,
        js: `// Add smooth scrolling and form handling
document.addEventListener('DOMContentLoaded', function() {
  // Smooth scrolling for navigation links
  const navLinks = document.querySelectorAll('nav a[href^="#"]');
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href').substring(1);
      const targetElement = document.getElementById(targetId);
      
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Newsletter form handling
  const newsletterForm = document.querySelector('form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const email = document.getElementById('email').value;
      
      if (email) {
        alert('Thank you for subscribing! We\\'ll send you the latest updates.');
        this.reset();
      }
    });
  }

  // Add reading time estimation
  const articles = document.querySelectorAll('article');
  articles.forEach(article => {
    const text = article.textContent;
    const wordCount = text.split(' ').length;
    const readingTime = Math.ceil(wordCount / 200); // Average reading speed
    
    const timeElement = document.createElement('span');
    timeElement.textContent = \` • \${readingTime} min read\`;
    timeElement.style.color = '#7f8c8d';
    timeElement.style.fontSize = '0.9rem';
    
    const timeContainer = article.querySelector('time');
    if (timeContainer) {
      timeContainer.parentNode.appendChild(timeElement);
    }
  });

  // Highlight current section in navigation
  function highlightCurrentSection() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    
    let currentSection = '';
    sections.forEach(section => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= 100 && rect.bottom >= 100) {
        currentSection = section.id;
      }
    });
    
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + currentSection) {
        link.classList.add('active');
      }
    });
  }
  
  window.addEventListener('scroll', highlightCurrentSection);
  highlightCurrentSection(); // Run on page load
});`
      },
      hints: [
        "Use semantic HTML5 elements instead of generic divs",
        "Include proper ARIA roles for better accessibility",
        "Add meaningful alt text for all images",
        "Use proper heading hierarchy (h1 > h2 > h3)",
        "Include meta description for SEO"
      ],
      challenges: [
        "Add breadcrumb navigation",
        "Include a search form with proper labels",
        "Add microdata markup for articles",
        "Create a table of contents for long articles"
      ]
    },
    homework: {
      description: "Create a complete business website with multiple pages using semantic HTML5 elements and proper document structure.",
      tasks: [
        {
          title: "Plan Site Structure",
          description: "Design a multi-page website structure with clear navigation and content hierarchy.",
          requirements: [
            "Create at least 4 different page types (home, about, services, contact)",
            "Plan proper heading hierarchy for each page",
            "Design navigation that works across all pages",
            "Include breadcrumb navigation where appropriate"
          ]
        },
        {
          title: "Implement Semantic Markup",
          description: "Build all pages using proper semantic HTML5 elements.",
          requirements: [
            "Use header, nav, main, article, section, aside, footer appropriately",
            "Include proper meta tags on all pages",
            "Use descriptive link text and proper href attributes",
            "Add ARIA roles where necessary for accessibility"
          ]
        },
        {
          title: "Add Rich Content",
          description: "Include various types of content with proper markup.",
          requirements: [
            "Add a contact form with proper labels and validation",
            "Include a data table with headers and captions",
            "Add image gallery with proper alt text",
            "Include lists, blockquotes, and other content types"
          ]
        }
      ],
      rubric: {
        "Semantic Structure (35%)": "Proper use of HTML5 semantic elements",
        "Content Organization (25%)": "Logical content hierarchy and navigation",
        "Accessibility (25%)": "ARIA roles, labels, and inclusive design",
        "Code Quality (15%)": "Clean, well-formatted, validated HTML"
      },
      hints: [
        "Start with a wireframe to plan your structure",
        "Use semantic elements to give meaning to your content",
        "Test your navigation with keyboard-only interaction",
        "Validate your HTML and check for accessibility issues"
      ]
    },
    quiz: {
      questions: [
        {
          question: "What's the main difference between <article> and <section>?",
          options: [
            "Article is for blog posts, section is for page areas",
            "Article is standalone content, section groups related content",
            "No difference, they're interchangeable",
            "Article is HTML5, section is HTML4"
          ],
          correct: "Article is standalone content, section groups related content",
          explanation: "Article represents standalone, redistributable content (like a blog post), while section represents a thematic grouping of content, typically with a heading."
        },
        {
          question: "Why should you use rel='noopener' on external links?",
          options: [
            "It improves SEO rankings",
            "It makes links load faster",
            "It prevents security vulnerabilities",
            "It's required by HTML5 standards"
          ],
          correct: "It prevents security vulnerabilities",
          explanation: "rel='noopener' prevents the new page from accessing the window.opener property, which could be exploited for cross-origin attacks when opening external links in new tabs."
        },
        {
          question: "What makes a good heading hierarchy?",
          options: [
            "Using h1 for all main headings",
            "Skipping heading levels for visual design",
            "Sequential levels (h1, h2, h3) that reflect content structure",
            "Using headings only for styling purposes"
          ],
          correct: "Sequential levels (h1, h2, h3) that reflect content structure",
          explanation: "Good heading hierarchy uses sequential levels (don't skip from h1 to h3) and reflects the logical structure of content, helping screen readers and search engines understand the page organization."
        },
        {
          question: "When should you use <nav> element?",
          options: [
            "For any collection of links",
            "Only for the main site navigation",
            "For major navigation blocks only",
            "For all navigation including social media links"
          ],
          correct: "For major navigation blocks only",
          explanation: "The <nav> element should be used for major navigation blocks, not every group of links. This includes main navigation, table of contents, or breadcrumbs, but not footer links or social media links."
        }
      ]
    },
    flowchart: `
graph TD
    A[HTML Document] --> B[DOCTYPE Declaration]
    A --> C[HTML Element]
    C --> D[Head Section]
    C --> E[Body Section]
    D --> F[Meta Tags]
    D --> G[Title]
    D --> H[Links to Resources]
    E --> I[Header]
    E --> J[Main]
    E --> K[Footer]
    I --> L[Site Logo/Title]
    I --> M[Navigation]
    J --> N[Articles/Sections]
    J --> O[Aside Content]
    N --> P[Headings]
    N --> Q[Paragraphs]
    N --> R[Lists]
    N --> S[Images/Media]
    
    style A fill:#e1f5fe
    style E fill:#f3e5f5
    style J fill:#e8f5e8
`,
    teacherNotes: {
      demoSteps: [
        "Show the difference between semantic and non-semantic markup",
        "Demonstrate how screen readers interpret semantic elements",
        "Use browser dev tools to show document outline",
        "Create a simple page structure step by step",
        "Show how semantic elements improve accessibility",
        "Demonstrate proper heading hierarchy"
      ],
      commonPitfalls: [
        "Using div instead of semantic elements",
        "Improper heading hierarchy (skipping levels)",
        "Forgetting alt attributes on images",
        "Not using proper form labels",
        "Overusing or misusing nav elements"
      ],
      timing: "20 minutes theory, 40 minutes hands-on practice, 15 minutes review",
      extensions: [
        "Introduce ARIA roles and landmarks",
        "Show accessibility testing tools",
        "Demonstrate SEO impact of semantic markup",
        "Explore progressive enhancement concepts"
      ]
    }
  },

  // Days 3-12 would follow similar pattern with appropriate content for each day
  // Including Forms & Tables, CSS Basics, CSS Layouts, JavaScript fundamentals, etc.
  // For brevity, I'm including a few more key days:

  {
    id: 3,
    title: "Forms & Tables",
    goal: "Master HTML forms and data tables for user interaction and information display",
    difficulty: "Beginner",
    estimatedTime: "90 minutes",
    checklist: [
      "Create accessible HTML forms",
      "Understand form validation",
      "Build data tables with proper structure",
      "Learn form submission handling"
    ],
    theory: [
      {
        title: "HTML Forms Fundamentals",
        content: "Forms are the primary way users interact with web applications. A well-designed form includes proper labels, input types, validation, and clear user feedback. HTML5 introduced new input types and validation attributes that work without JavaScript, providing better user experience and accessibility.",
        codeExample: {
          code: `<form action="/submit" method="POST" novalidate>
  <fieldset>
    <legend>Personal Information</legend>
    
    <div class="form-group">
      <label for="fullName">Full Name *</label>
      <input type="text" id="fullName" name="fullName" 
             required minlength="2" maxlength="50"
             placeholder="Enter your full name"
             aria-describedby="fullName-help">
      <small id="fullName-help">Please enter your first and last name</small>
    </div>
    
    <div class="form-group">
      <label for="email">Email Address *</label>
      <input type="email" id="email" name="email" 
             required placeholder="you@example.com"
             aria-describedby="email-error">
      <div id="email-error" role="alert" aria-live="polite"></div>
    </div>
    
    <div class="form-group">
      <label for="phone">Phone Number</label>
      <input type="tel" id="phone" name="phone" 
             pattern="[0-9]{3}-[0-9]{3}-[0-9]{4}"
             placeholder="123-456-7890">
    </div>
  </fieldset>
  
  <fieldset>
    <legend>Preferences</legend>
    
    <div class="form-group">
      <label for="country">Country</label>
      <select id="country" name="country" required>
        <option value="">Choose your country</option>
        <option value="us">United States</option>
        <option value="ca">Canada</option>
        <option value="uk">United Kingdom</option>
      </select>
    </div>
    
    <div class="form-group">
      <fieldset>
        <legend>How did you hear about us?</legend>
        <label><input type="radio" name="source" value="search"> Search Engine</label>
        <label><input type="radio" name="source" value="social"> Social Media</label>
        <label><input type="radio" name="source" value="friend"> Friend/Referral</label>
      </fieldset>
    </div>
    
    <div class="form-group">
      <label>
        <input type="checkbox" name="newsletter" value="yes">
        Subscribe to our newsletter
      </label>
    </div>
  </fieldset>
  
  <div class="form-actions">
    <button type="submit">Submit Form</button>
    <button type="reset">Clear Form</button>
  </div>
</form>`,
          language: "html",
          explanation: "This form demonstrates proper labeling, fieldsets for grouping, various input types, validation attributes, ARIA attributes for accessibility, and semantic structure. The novalidate attribute allows custom JavaScript validation while maintaining HTML5 validation as fallback."
        },
        keyPoints: [
          "Always use labels associated with form controls via 'for' attribute",
          "Group related fields with fieldset and legend elements",
          "Use appropriate input types (email, tel, date, etc.) for better UX",
          "Include validation attributes (required, pattern, min, max)",
          "Provide clear error messages and feedback to users"
        ]
      }
    ],
    practical: {
      instructions: "Create a complete contact form with validation and a data table showing services.",
      defaultCode: {
        html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Contact Us - Web Services</title>
</head>
<body>
  <header>
    <h1>Professional Web Services</h1>
    <nav>
      <ul>
        <li><a href="#services">Services</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  </header>

  <main>
    <section id="services">
      <h2>Our Services & Pricing</h2>
      <table>
        <caption>Web Development Services Comparison</caption>
        <thead>
          <tr>
            <th scope="col">Service</th>
            <th scope="col">Basic</th>
            <th scope="col">Professional</th>
            <th scope="col">Enterprise</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Website Design</th>
            <td>3 Pages</td>
            <td>10 Pages</td>
            <td>Unlimited</td>
          </tr>
          <tr>
            <th scope="row">Mobile Responsive</th>
            <td>✓</td>
            <td>✓</td>
            <td>✓</td>
          </tr>
          <tr>
            <th scope="row">SEO Optimization</th>
            <td>Basic</td>
            <td>Advanced</td>
            <td>Complete</td>
          </tr>
          <tr>
            <th scope="row">Support</th>
            <td>Email</td>
            <td>Phone + Email</td>
            <td>24/7 Dedicated</td>
          </tr>
          <tr>
            <th scope="row">Price</th>
            <td>$500</td>
            <td>$1,500</td>
            <td>$5,000</td>
          </tr>
        </tbody>
      </table>
    </section>

    <section id="contact">
      <h2>Get in Touch</h2>
      <form id="contactForm" novalidate>
        <fieldset>
          <legend>Contact Information</legend>
          
          <div class="form-group">
            <label for="name">Full Name *</label>
            <input type="text" id="name" name="name" required 
                   minlength="2" maxlength="100"
                   aria-describedby="name-error">
            <div id="name-error" class="error-message" role="alert"></div>
          </div>

          <div class="form-group">
            <label for="email">Email Address *</label>
            <input type="email" id="email" name="email" required
                   aria-describedby="email-error">
            <div id="email-error" class="error-message" role="alert"></div>
          </div>

          <div class="form-group">
            <label for="phone">Phone Number</label>
            <input type="tel" id="phone" name="phone"
                   pattern="[0-9]{3}-[0-9]{3}-[0-9]{4}"
                   placeholder="123-456-7890">
          </div>

          <div class="form-group">
            <label for="company">Company</label>
            <input type="text" id="company" name="company" maxlength="100">
          </div>
        </fieldset>

        <fieldset>
          <legend>Project Details</legend>
          
          <div class="form-group">
            <label for="service">Service Interested In *</label>
            <select id="service" name="service" required>
              <option value="">Please select a service</option>
              <option value="basic">Basic Website ($500)</option>
              <option value="professional">Professional Website ($1,500)</option>
              <option value="enterprise">Enterprise Solution ($5,000)</option>
              <option value="consultation">Free Consultation</option>
            </select>
          </div>

          <div class="form-group">
            <label for="budget">Budget Range</label>
            <select id="budget" name="budget">
              <option value="">Select budget range</option>
              <option value="under-1k">Under $1,000</option>
              <option value="1k-5k">$1,000 - $5,000</option>
              <option value="5k-10k">$5,000 - $10,000</option>
              <option value="over-10k">Over $10,000</option>
            </select>
          </div>

          <div class="form-group">
            <label for="timeline">Project Timeline</label>
            <select id="timeline" name="timeline">
              <option value="">Select timeline</option>
              <option value="asap">ASAP</option>
              <option value="1-month">Within 1 month</option>
              <option value="3-months">Within 3 months</option>
              <option value="6-months">Within 6 months</option>
              <option value="no-rush">No specific timeline</option>
            </select>
          </div>

          <div class="form-group">
            <label for="message">Project Description *</label>
            <textarea id="message" name="message" required 
                      minlength="10" maxlength="1000" 
                      rows="5"
                      placeholder="Tell us about your project requirements..."
                      aria-describedby="message-help message-error"></textarea>
            <small id="message-help">Minimum 10 characters, maximum 1000 characters</small>
            <div id="message-error" class="error-message" role="alert"></div>
          </div>
        </fieldset>

        <fieldset>
          <legend>Additional Options</legend>
          
          <div class="checkbox-group">
            <label>
              <input type="checkbox" name="services[]" value="hosting">
              Include web hosting setup
            </label>
            <label>
              <input type="checkbox" name="services[]" value="maintenance">
              Ongoing maintenance plan
            </label>
            <label>
              <input type="checkbox" name="services[]" value="training">
              Content management training
            </label>
          </div>

          <div class="form-group">
            <fieldset>
              <legend>Preferred Contact Method</legend>
              <label><input type="radio" name="contact-method" value="email" checked> Email</label>
              <label><input type="radio" name="contact-method" value="phone"> Phone</label>
              <label><input type="radio" name="contact-method" value="both"> Either Email or Phone</label>
            </fieldset>
          </div>

          <div class="form-group">
            <label>
              <input type="checkbox" name="newsletter" value="yes">
              Subscribe to our web development newsletter
            </label>
          </div>
        </fieldset>

        <div class="form-actions">
          <button type="submit">Send Message</button>
          <button type="reset">Clear Form</button>
        </div>
      </form>
    </section>
  </main>

  <footer>
    <p>&copy; 2025 Professional Web Services. All rights reserved.</p>
  </footer>
</body>
</html>`,
        css: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  line-height: 1.6;
  color: #333;
  background-color: #f8f9fa;
}

header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 2rem 0;
  text-align: center;
}

header h1 {
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

nav ul {
  list-style: none;
  display: flex;
  justify-content: center;
  gap: 2rem;
}

nav a {
  color: white;
  text-decoration: none;
  font-weight: 500;
  padding: 0.5rem 1rem;
  border-radius: 5px;
  transition: background-color 0.3s;
}

nav a:hover {
  background-color: rgba(255, 255, 255, 0.2);
}

main {
  max-width: 1000px;
  margin: 0 auto;
  padding: 2rem;
}

section {
  background: white;
  margin-bottom: 3rem;
  padding: 2rem;
  border-radius: 10px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

h2 {
  color: #2c3e50;
  margin-bottom: 1.5rem;
  font-size: 2rem;
}

/* Table Styles */
table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 1rem;
  font-size: 0.95rem;
}

caption {
  font-size: 1.2rem;
  font-weight: bold;
  margin-bottom: 1rem;
  color: #2c3e50;
}

th, td {
  padding: 1rem;
  text-align: left;
  border: 1px solid #ddd;
}

thead th {
  background-color: #3498db;
  color: white;
  font-weight: 600;
}

tbody th {
  background-color: #ecf0f1;
  font-weight: 600;
  color: #2c3e50;
}

tbody tr:nth-child(even) {
  background-color: #f8f9fa;
}

tbody tr:hover {
  background-color: #e3f2fd;
}

td:not(:first-child) {
  text-align: center;
}

/* Form Styles */
form {
  max-width: 800px;
}

fieldset {
  border: 2px solid #e1e5e9;
  border-radius: 8px;
  padding: 1.5rem;
  margin-bottom: 2rem;
  background: #fafbfc;
}

legend {
  font-weight: 600;
  color: #2c3e50;
  padding: 0 1rem;
  font-size: 1.1rem;
}

.form-group {
  margin-bottom: 1.5rem;
}

label {
  display: block;
  font-weight: 500;
  margin-bottom: 0.5rem;
  color: #2c3e50;
}

input[type="text"],
input[type="email"],
input[type="tel"],
select,
textarea {
  width: 100%;
  padding: 0.75rem;
  border: 2px solid #e1e5e9;
  border-radius: 5px;
  font-size: 1rem;
  transition: border-color 0.3s, box-shadow 0.3s;
  background-color: white;
}

input:focus,
select:focus,
textarea:focus {
  outline: none;
  border-color: #3498db;
  box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.1);
}

input:valid {
  border-color: #27ae60;
}

input:invalid:not(:placeholder-shown) {
  border-color: #e74c3c;
}

.error-message {
  color: #e74c3c;
  font-size: 0.875rem;
  margin-top: 0.25rem;
  display: none;
}

.error-message.show {
  display: block;
}

small {
  color: #6c757d;
  font-size: 0.875rem;
  display: block;
  margin-top: 0.25rem;
}

.checkbox-group {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.checkbox-group label,
fieldset label {
  display: flex;
  align-items: center;
  font-weight: normal;
  margin-bottom: 0;
}

input[type="checkbox"],
input[type="radio"] {
  width: auto;
  margin-right: 0.5rem;
  transform: scale(1.2);
}

textarea {
  resize: vertical;
  min-height: 120px;
}

.form-actions {
  display: flex;
  gap: 1rem;
  justify-content: flex-start;
  padding-top: 1rem;
  border-top: 1px solid #e1e5e9;
}

button {
  padding: 0.75rem 2rem;
  border: none;
  border-radius: 5px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
}

button[type="submit"] {
  background: linear-gradient(135deg, #27ae60, #2ecc71);
  color: white;
}

button[type="submit"]:hover {
  background: linear-gradient(135deg, #229954, #27ae60);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(39, 174, 96, 0.3);
}

button[type="reset"] {
  background: #95a5a6;
  color: white;
}

button[type="reset"]:hover {
  background: #7f8c8d;
}

footer {
  background: #2c3e50;
  color: white;
  text-align: center;
  padding: 2rem;
  margin-top: 3rem;
}

/* Responsive Design */
@media (max-width: 768px) {
  header h1 {
    font-size: 1.8rem;
  }
  
  nav ul {
    flex-direction: column;
    gap: 1rem;
  }
  
  main {
    padding: 1rem;
  }
  
  table {
    font-size: 0.85rem;
  }
  
  th, td {
    padding: 0.5rem;
  }
  
  .form-actions {
    flex-direction: column;
  }
  
  button {
    width: 100%;
  }
}

/* Print Styles */
@media print {
  header,
  footer {
    display: none;
  }
  
  form {
    break-inside: avoid;
  }
  
  table {
    break-inside: avoid;
  }
}`,
        js: `// Form validation and enhancement
document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('contactForm');
  const requiredFields = form.querySelectorAll('[required]');
  
  // Custom form validation
  function validateField(field) {
    const errorElement = document.getElementById(field.id + '-error');
    let isValid = true;
    let errorMessage = '';
    
    // Clear previous errors
    errorElement.textContent = '';
    errorElement.classList.remove('show');
    field.classList.remove('error');
    
    // Check if field is required and empty
    if (field.hasAttribute('required') && !field.value.trim()) {
      isValid = false;
      errorMessage = 'This field is required.';
    }
    // Email validation
    else if (field.type === 'email' && field.value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(field.value)) {
        isValid = false;
        errorMessage = 'Please enter a valid email address.';
      }
    }
    // Phone validation
    else if (field.type === 'tel' && field.value) {
      const phoneRegex = /^[0-9]{3}-[0-9]{3}-[0-9]{4}$/;
      if (!phoneRegex.test(field.value)) {
        isValid = false;
        errorMessage = 'Please enter phone number in format: 123-456-7890';
      }
    }
    // Text length validation
    else if (field.type === 'text' || field.tagName === 'TEXTAREA') {
      const minLength = parseInt(field.getAttribute('minlength'));
      const maxLength = parseInt(field.getAttribute('maxlength'));
      
      if (minLength && field.value.length < minLength) {
        isValid = false;
        errorMessage = \`Minimum \${minLength} characters required.\`;
      } else if (maxLength && field.value.length > maxLength) {
        isValid = false;
        errorMessage = \`Maximum \${maxLength} characters allowed.\`;
      }
    }
    
    // Show error message if invalid
    if (!isValid && errorElement) {
      errorElement.textContent = errorMessage;
      errorElement.classList.add('show');
      field.classList.add('error');
    }
    
    return isValid;
  }
  
  // Real-time validation
  requiredFields.forEach(field => {
    field.addEventListener('blur', function() {
      validateField(this);
    });
    
    field.addEventListener('input', function() {
      // Clear error on input if field was previously invalid
      if (this.classList.contains('error')) {
        validateField(this);
      }
    });
  });
  
  // Form submission
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    let isFormValid = true;
    
    // Validate all required fields
    requiredFields.forEach(field => {
      if (!validateField(field)) {
        isFormValid = false;
      }
    });
    
    if (isFormValid) {
      // Simulate form submission
      const submitButton = form.querySelector('button[type="submit"]');
      const originalText = submitButton.textContent;
      
      submitButton.textContent = 'Sending...';
      submitButton.disabled = true;
      
      // Simulate API call
      setTimeout(() => {
        alert('Thank you for your message! We\\'ll get back to you within 24 hours.');
        form.reset();
        submitButton.textContent = originalText;
        submitButton.disabled = false;
        
        // Clear any error messages
        form.querySelectorAll('.error-message').forEach(error => {
          error.classList.remove('show');
        });
        form.querySelectorAll('.error').forEach(field => {
          field.classList.remove('error');
        });
      }, 2000);
    } else {
      // Scroll to first error
      const firstError = form.querySelector('.error');
      if (firstError) {
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        firstError.focus();
      }
    }
  });
  
  // Character counter for textarea
  const messageField = document.getElementById('message');
  const messageHelp = document.getElementById('message-help');
  
  if (messageField && messageHelp) {
    messageField.addEventListener('input', function() {
      const currentLength = this.value.length;
      const maxLength = this.getAttribute('maxlength');
      messageHelp.textContent = \`\${currentLength}/\${maxLength} characters\`;
      
      if (currentLength < 10) {
        messageHelp.style.color = '#e74c3c';
      } else if (currentLength > maxLength * 0.9) {
        messageHelp.style.color = '#f39c12';
      } else {
        messageHelp.style.color = '#27ae60';
      }
    });
  }
  
  // Auto-format phone number
  const phoneField = document.getElementById('phone');
  if (phoneField) {
    phoneField.addEventListener('input', function() {
      let value = this.value.replace(/\D/g, '');
      if (value.length >= 6) {
        value = value.substring(0,3) + '-' + value.substring(3,6) + '-' + value.substring(6,10);
      } else if (value.length >= 3) {
        value = value.substring(0,3) + '-' + value.substring(3);
      }
      this.value = value;
    });
  }
  
  // Service price update
  const serviceSelect = document.getElementById('service');
  if (serviceSelect) {
    serviceSelect.addEventListener('change', function() {
      const budgetSelect = document.getElementById('budget');
      if (budgetSelect && this.value) {
        // Auto-select appropriate budget based on service
        const serviceValue = this.value;
        if (serviceValue === 'basic') {
          budgetSelect.value = 'under-1k';
        } else if (serviceValue === 'professional') {
          budgetSelect.value = '1k-5k';
        } else if (serviceValue === 'enterprise') {
          budgetSelect.value = '5k-10k';
        }
      }
    });
  }
  
  // Table enhancement - sortable columns
  const table = document.querySelector('table');
  if (table) {
    const headers = table.querySelectorAll('th[scope="col"]');
    headers.forEach((header, index) => {
      if (index > 0) { // Skip first column (service names)
        header.style.cursor = 'pointer';
        header.title = 'Click to sort';
        
        header.addEventListener('click', function() {
          // Simple visual feedback for sorting
          this.style.backgroundColor = this.style.backgroundColor === 'rgb(52, 152, 219)' ? '#2980b9' : '#3498db';
          
          // You could implement actual sorting logic here
          console.log('Sorting by column:', this.textContent);
        });
      }
    });
  }
  
  // Smooth scrolling for navigation
  document.querySelectorAll('nav a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href').substring(1);
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
});`
      },
      hints: [
        "Use proper table structure with thead, tbody, th, and td elements",
        "Include table captions and scope attributes for accessibility",
        "Always associate form labels with their input elements",
        "Use fieldsets to group related form elements",
        "Implement both client-side and server-side validation"
      ],
      challenges: [
        "Add form progress indicator",
        "Implement file upload with drag and drop",
        "Add sortable table columns",
        "Create a form wizard with multiple steps"
      ]
    },
    homework: {
      description: "Create a comprehensive contact system with multiple forms and data presentation.",
      tasks: [
        {
          title: "Build Contact Forms",
          description: "Create different types of forms for various user interactions.",
          requirements: [
            "Contact form with validation",
            "Newsletter signup form",
            "Job application form with file upload",
            "Customer feedback survey"
          ]
        },
        {
          title: "Create Data Tables",
          description: "Design tables to present information clearly and accessibly.",
          requirements: [
            "Services comparison table",
            "Pricing table with different plans",
            "Staff directory table",
            "FAQ table with expandable answers"
          ]
        },
        {
          title: "Enhance with Accessibility",
          description: "Ensure all forms and tables are fully accessible.",
          requirements: [
            "Proper ARIA labels and roles",
            "Keyboard navigation support",
            "Screen reader compatibility",
            "Error handling and feedback"
          ]
        }
      ],
      rubric: {
        "Form Structure (30%)": "Proper form elements, labels, and validation",
        "Table Structure (25%)": "Semantic table markup with proper headers",
        "Accessibility (25%)": "ARIA attributes, keyboard support, screen reader compatibility",
        "User Experience (20%)": "Clear validation, helpful error messages, intuitive design"
      },
      hints: [
        "Test forms with keyboard navigation only",
        "Use browser dev tools to check form validation",
        "Include helpful placeholder text and instructions",
        "Make sure error messages are clear and actionable"
      ]
    },
    quiz: {
      questions: [
        {
          question: "What's the purpose of the 'for' attribute in labels?",
          options: [
            "To style the label",
            "To associate the label with a form control",
            "To group multiple labels",
            "To validate form input"
          ],
          correct: "To associate the label with a form control",
          explanation: "The 'for' attribute creates an association between the label and a form control, improving accessibility and allowing users to click the label to focus the input."
        },
        {
          question: "When should you use GET vs POST for form submission?",
          options: [
            "GET for secure data, POST for public data",
            "GET for small data, POST for large data",
            "GET for retrieving data, POST for sending/changing data",
            "No difference, they're interchangeable"
          ],
          correct: "GET for retrieving data, POST for sending/changing data",
          explanation: "GET should be used for retrieving data (like search), while POST should be used for sending data that changes server state (like form submissions, logins)."
        },
        {
          question: "What makes a data table accessible?",
          options: [
            "Using div and span elements",
            "Adding lots of colors and styling",
            "Using th elements with scope attributes",
            "Making it responsive only"
          ],
          correct: "Using th elements with scope attributes",
          explanation: "Accessible tables use th elements for headers with scope attributes (row/col) to establish relationships between headers and data cells, plus captions for context."
        },
        {
          question: "Why use the 'required' attribute on form fields?",
          options: [
            "It makes fields look different",
            "It provides built-in HTML5 validation",
            "It's only for decoration",
            "It submits the form automatically"
          ],
          correct: "It provides built-in HTML5 validation",
          explanation: "The 'required' attribute provides built-in browser validation, preventing form submission if required fields are empty, and improving accessibility for screen readers."
        }
      ]
    },
    flowchart: `
graph TD
    A[User Visits Page] --> B[Sees Form]
    B --> C[Fills Out Fields]
    C --> D{Client-side Validation}
    D -->|Invalid| E[Show Error Messages]
    E --> C
    D -->|Valid| F[Submit to Server]
    F --> G{Server-side Validation}
    G -->|Invalid| H[Return Error Response]
    H --> E
    G -->|Valid| I[Process Data]
    I --> J[Send Success Response]
    J --> K[Show Success Message]
    
    style A fill:#e1f5fe
    style K fill:#c8e6c9
    style E fill:#ffcdd2
    style H fill:#ffcdd2
`,
    teacherNotes: {
      demoSteps: [
        "Show form without labels and demonstrate accessibility issues",
        "Add proper labels and show the improvement",
        "Demonstrate form validation in browser dev tools",
        "Show how screen readers interact with forms",
        "Create a simple table and add accessibility features",
        "Demonstrate table sorting and responsive design"
      ],
      commonPitfalls: [
        "Forms without proper labels",
        "Missing form validation",
        "Tables without headers or scope attributes",
        "Not handling form submission properly",
        "Forgetting to group related form elements"
      ],
      timing: "25 minutes theory, 50 minutes hands-on practice, 15 minutes accessibility testing",
      extensions: [
        "Advanced form validation techniques",
        "Form submission with AJAX",
        "Complex table features like sorting and filtering",
        "Form accessibility testing with screen readers"
      ]
    }
  },

  {
    id: 4,
    title: "CSS Fundamentals & Styling",
    goal: "Master CSS basics, selectors, and styling techniques to create beautiful web pages",
    difficulty: "Beginner",
    estimatedTime: "90 minutes",
    checklist: [
      "Learn CSS syntax and selectors",
      "Understand the box model",
      "Master colors, fonts, and typography",
      "Practice layout with flexbox"
    ],
    theory: [
      {
        title: "CSS Basics and Selectors",
        content: "CSS (Cascading Style Sheets) controls the visual appearance of HTML elements. It uses selectors to target specific elements and properties to define their appearance. Understanding CSS selectors is crucial for styling web pages effectively.",
        keyPoints: [
          "CSS separates content (HTML) from presentation (styling)",
          "Selectors target HTML elements for styling",
          "Properties define what aspect to style (color, size, position)",
          "Values define how to style that aspect"
        ]
      },
      {
        title: "The CSS Box Model",
        content: "Every HTML element is a box with content, padding, border, and margin. Understanding the box model is essential for proper layout and spacing in web design.",
        keyPoints: [
          "Content: The actual content (text, images)",
          "Padding: Space between content and border",
          "Border: Line around the padding",
          "Margin: Space outside the border"
        ]
      }
    ],
    practical: {
      instructions: "Create a styled portfolio page using CSS fundamentals and the box model.",
      defaultCode: {
        html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My Portfolio</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <header>
    <h1>John Doe</h1>
    <nav>
      <ul>
        <li><a href="#about">About</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  </header>
  
  <main>
    <section id="about">
      <h2>About Me</h2>
      <p>I'm a passionate web developer...</p>
    </section>
    
    <section id="projects">
      <h2>My Projects</h2>
      <div class="project-card">
        <h3>Project 1</h3>
        <p>Description of project 1</p>
      </div>
    </section>
  </main>
</body>
</html>`,
        css: `/* Reset and base styles */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Arial', sans-serif;
  line-height: 1.6;
  color: #333;
}

/* Header styles */
header {
  background-color: #2c3e50;
  color: white;
  padding: 1rem 0;
}

header h1 {
  text-align: center;
  margin-bottom: 1rem;
}

nav ul {
  list-style: none;
  display: flex;
  justify-content: center;
  gap: 2rem;
}

nav a {
  color: white;
  text-decoration: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  transition: background-color 0.3s;
}

nav a:hover {
  background-color: #34495e;
}

/* Main content */
main {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

section {
  margin-bottom: 3rem;
  padding: 2rem;
  background-color: #f8f9fa;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

h2 {
  color: #2c3e50;
  margin-bottom: 1rem;
  border-bottom: 2px solid #3498db;
  padding-bottom: 0.5rem;
}

/* Project card */
.project-card {
  background-color: white;
  padding: 1.5rem;
  border-radius: 6px;
  margin-top: 1rem;
  border-left: 4px solid #3498db;
}

.project-card h3 {
  color: #2c3e50;
  margin-bottom: 0.5rem;
}

/* Responsive design */
@media (max-width: 768px) {
  nav ul {
    flex-direction: column;
    align-items: center;
  }
  
  main {
    padding: 1rem;
  }
  
  section {
    padding: 1rem;
  }
}`
      }
    },
    homework: {
      description: "Build a complete portfolio website with advanced CSS styling and responsive design.",
      tasks: [
        {
          title: "Create CSS Layout",
          description: "Design a responsive layout using CSS Grid and Flexbox.",
          requirements: [
            "Use CSS Grid for main layout structure",
            "Implement Flexbox for component layouts",
            "Create responsive breakpoints",
            "Ensure mobile-first design approach"
          ]
        },
        {
          title: "Style Components",
          description: "Style all components with consistent design system.",
          requirements: [
            "Create reusable CSS classes",
            "Implement consistent color scheme",
            "Add hover effects and transitions",
            "Style forms and interactive elements"
          ]
        }
      ]
    },
    quiz: {
      questions: [
        {
          question: "What does CSS stand for?",
          options: [
            "Cascading Style Sheets",
            "Computer Style Sheets",
            "Creative Style Sheets",
            "Colorful Style Sheets"
          ],
          correct: "Cascading Style Sheets",
          explanation: "CSS stands for Cascading Style Sheets, which is used to style HTML elements."
        }
      ]
    }
  },

  {
    id: 5,
    title: "CSS Layout & Flexbox",
    goal: "Master CSS layout techniques including Flexbox and Grid for modern web design",
    difficulty: "Beginner",
    estimatedTime: "75 minutes",
    checklist: [
      "Learn Flexbox fundamentals",
      "Master CSS Grid basics",
      "Create responsive layouts",
      "Practice modern CSS techniques"
    ],
    theory: [
      {
        title: "Flexbox Fundamentals",
        content: "Flexbox is a one-dimensional layout method that allows you to arrange items in rows or columns. It's perfect for creating flexible and responsive layouts.",
        keyPoints: [
          "Flexbox works on one dimension at a time (row or column)",
          "Main axis and cross axis define the layout direction",
          "Flex items can grow, shrink, and have different sizes",
          "Justify-content controls alignment along main axis"
        ]
      }
    ],
    practical: {
      instructions: "Create a responsive card layout using Flexbox and CSS Grid.",
      defaultCode: {
        html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Card Layout</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <div class="container">
    <h1>My Projects</h1>
    <div class="card-grid">
      <div class="card">
        <h3>Project 1</h3>
        <p>Description of project 1</p>
        <button>Learn More</button>
      </div>
      <div class="card">
        <h3>Project 2</h3>
        <p>Description of project 2</p>
        <button>Learn More</button>
      </div>
      <div class="card">
        <h3>Project 3</h3>
        <p>Description of project 3</p>
        <button>Learn More</button>
      </div>
    </div>
  </div>
</body>
</html>`,
        css: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  background-color: #f4f4f4;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

h1 {
  text-align: center;
  margin-bottom: 2rem;
  color: #333;
}

.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.card {
  background: white;
  border-radius: 8px;
  padding: 2rem;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  display: flex;
  flex-direction: column;
  transition: transform 0.3s ease;
}

.card:hover {
  transform: translateY(-5px);
}

.card h3 {
  color: #2c3e50;
  margin-bottom: 1rem;
}

.card p {
  color: #666;
  margin-bottom: 1.5rem;
  flex-grow: 1;
}

.card button {
  background-color: #3498db;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.card button:hover {
  background-color: #2980b9;
}`
      }
    },
    homework: {
      description: "Create a responsive dashboard layout using CSS Grid and Flexbox.",
      tasks: [
        {
          title: "Grid Layout",
          description: "Build the main dashboard structure using CSS Grid.",
          requirements: [
            "Create a grid with header, sidebar, main content, and footer",
            "Make the layout responsive",
            "Use grid areas for better organization"
          ]
        }
      ]
    },
    quiz: {
      questions: [
        {
          question: "What is the main difference between Flexbox and Grid?",
          options: [
            "Flexbox is 1D, Grid is 2D",
            "Grid is 1D, Flexbox is 2D",
            "No difference",
            "Flexbox is newer"
          ],
          correct: "Flexbox is 1D, Grid is 2D",
          explanation: "Flexbox works in one dimension (row or column), while CSS Grid works in two dimensions (rows and columns simultaneously)."
        }
      ]
    }
  },

  // Additional days would continue with CSS, JavaScript, and React content
  // For demonstration purposes, I'll add a few more key days:

  {
    id: 6,
    title: "Introduction to JavaScript",
    goal: "Learn JavaScript fundamentals and basic DOM manipulation",
    difficulty: "Beginner",
    estimatedTime: "120 minutes",
    checklist: [
      "Understand variables and data types",
      "Learn basic JavaScript syntax",
      "Practice with console methods",
      "Start DOM manipulation"
    ],
    theory: [
      {
        title: "JavaScript Basics",
        content: "JavaScript is the programming language of the web, enabling interactive and dynamic behavior in web pages. It runs in browsers and can manipulate HTML and CSS, respond to user events, and communicate with servers. Modern JavaScript follows the ECMAScript standard, with ES6+ introducing many powerful features like arrow functions, template literals, and destructuring.",
        codeExample: {
          code: `// Variables and data types
let userName = "Alice";
const userAge = 28;
var isLoggedIn = true; // Avoid var in modern JS

// Template literals (ES6+)
const greeting = \`Hello, \${userName}! You are \${userAge} years old.\`;
console.log(greeting);

// Arrays and objects
const hobbies = ["reading", "coding", "gaming"];
const user = {
  name: userName,
  age: userAge,
  hobbies: hobbies,
  greet() {
    return \`Hi, I'm \${this.name}\`;
  }
};

console.log(user.greet());
console.log("User's hobbies:", user.hobbies.join(", "));

// Basic DOM manipulation
document.addEventListener('DOMContentLoaded', function() {
  // Find elements
  const heading = document.querySelector('h1');
  const button = document.getElementById('myButton');
  
  // Change content
  if (heading) {
    heading.textContent = 'Welcome to JavaScript!';
    heading.style.color = '#3498db';
  }
  
  // Add event listener
  if (button) {
    button.addEventListener('click', function() {
      alert('Button clicked!');
    });
  }
});`,
          language: "javascript",
          explanation: "This example demonstrates variable declarations (let, const, var), template literals with \${} syntax, objects and arrays, basic methods, and simple DOM manipulation with event listeners. The DOMContentLoaded event ensures the code runs after HTML is loaded."
        },
        keyPoints: [
          "Use 'let' for variables that change, 'const' for constants",
          "Template literals (\`\`) allow string interpolation with \${}",
          "Objects store key-value pairs, arrays store ordered lists",
          "querySelector() finds elements, addEventListener() handles events",
          "Always wait for DOM to load before manipulating elements"
        ]
      }
    ],
    practical: {
      instructions: "Create an interactive user profile page with JavaScript functionality.",
      defaultCode: {
        html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Interactive Profile - JavaScript Basics</title>
</head>
<body>
  <header>
    <h1 id="mainTitle">User Profile</h1>
    <button id="toggleTheme">Toggle Theme</button>
  </header>

  <main>
    <section class="user-info">
      <h2>Personal Information</h2>
      <div class="profile-card">
        <img id="profileImage" src="https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1" alt="Profile picture">
        <div class="info">
          <p><strong>Name:</strong> <span id="userName">John Doe</span></p>
          <p><strong>Age:</strong> <span id="userAge">25</span></p>
          <p><strong>Location:</strong> <span id="userLocation">New York, NY</span></p>
          <p><strong>Occupation:</strong> <span id="userOccupation">Web Developer</span></p>
        </div>
      </div>
      
      <div class="edit-section">
        <h3>Edit Profile</h3>
        <input type="text" id="nameInput" placeholder="Enter your name">
        <input type="number" id="ageInput" placeholder="Enter your age" min="18" max="100">
        <input type="text" id="locationInput" placeholder="Enter your location">
        <input type="text" id="occupationInput" placeholder="Enter your occupation">
        <button id="updateProfile">Update Profile</button>
      </div>
    </section>

    <section class="statistics">
      <h2>Profile Statistics</h2>
      <div class="stats-grid">
        <div class="stat-card">
          <h3 id="visitCount">0</h3>
          <p>Profile Views</p>
        </div>
        <div class="stat-card">
          <h3 id="updateCount">0</h3>
          <p>Updates Made</p>
        </div>
        <div class="stat-card">
          <h3 id="timeSpent">0</h3>
          <p>Time on Page (seconds)</p>
        </div>
      </div>
    </section>

    <section class="interactive-elements">
      <h2>Fun Interactions</h2>
      
      <div class="color-picker">
        <h3>Choose Your Favorite Color</h3>
        <div class="color-buttons">
          <button class="color-btn" data-color="#e74c3c" style="background: #e74c3c;"></button>
          <button class="color-btn" data-color="#3498db" style="background: #3498db;"></button>
          <button class="color-btn" data-color="#2ecc71" style="background: #2ecc71;"></button>
          <button class="color-btn" data-color="#f39c12" style="background: #f39c12;"></button>
          <button class="color-btn" data-color="#9b59b6" style="background: #9b59b6;"></button>
        </div>
        <p>Selected color: <span id="selectedColor">None</span></p>
      </div>

      <div class="mood-tracker">
        <h3>How are you feeling today?</h3>
        <div class="mood-buttons">
          <button class="mood-btn" data-mood="😀">Happy</button>
          <button class="mood-btn" data-mood="😎">Cool</button>
          <button class="mood-btn" data-mood="🤔">Thoughtful</button>
          <button class="mood-btn" data-mood="😴">Tired</button>
          <button class="mood-btn" data-mood="🎉">Excited</button>
        </div>
        <div id="moodDisplay" class="mood-display">
          <p>Current mood: <span id="currentMood">😊 Neutral</span></p>
          <p id="moodMessage">Welcome! Click a mood to get started.</p>
        </div>
      </div>

      <div class="name-generator">
        <h3>Random Username Generator</h3>
        <button id="generateUsername">Generate New Username</button>
        <p>Suggested username: <strong id="generatedName">Click generate!</strong></p>
      </div>
    </section>

    <section class="console-demo">
      <h2>JavaScript Console Demo</h2>
      <p>Open your browser's developer tools (F12) and check the console to see JavaScript messages!</p>
      <button id="consoleDemo">Log Messages to Console</button>
      <div id="consoleOutput">
        <h4>Console Output Preview:</h4>
        <pre id="consolePreview"></pre>
      </div>
    </section>
  </main>

  <footer>
    <p>&copy; 2025 Interactive Profile Demo</p>
    <p id="lastUpdated">Last updated: Never</p>
  </footer>
</body>
</html>`,
        css: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

:root {
  --primary-color: #3498db;
  --secondary-color: #2ecc71;
  --background-color: #f8f9fa;
  --text-color: #2c3e50;
  --card-background: #ffffff;
  --border-color: #e1e5e9;
  --shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

[data-theme="dark"] {
  --primary-color: #3498db;
  --secondary-color: #2ecc71;
  --background-color: #2c3e50;
  --text-color: #ecf0f1;
  --card-background: #34495e;
  --border-color: #4a6741;
  --shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  line-height: 1.6;
  color: var(--text-color);
  background-color: var(--background-color);
  transition: all 0.3s ease;
}

header {
  background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
  color: white;
  padding: 2rem 0;
  text-align: center;
  position: relative;
}

#mainTitle {
  font-size: 2.5rem;
  margin-bottom: 1rem;
  transition: transform 0.3s ease;
}

#mainTitle:hover {
  transform: scale(1.05);
}

#toggleTheme {
  position: absolute;
  top: 1rem;
  right: 2rem;
  padding: 0.5rem 1rem;
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 25px;
  cursor: pointer;
  transition: all 0.3s ease;
}

#toggleTheme:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: translateY(-2px);
}

main {
  max-width: 1000px;
  margin: 0 auto;
  padding: 2rem;
}

section {
  background: var(--card-background);
  margin-bottom: 2rem;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: var(--shadow);
  border: 1px solid var(--border-color);
  transition: all 0.3s ease;
}

section:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
}

h2 {
  color: var(--primary-color);
  margin-bottom: 1.5rem;
  font-size: 1.8rem;
}

h3 {
  margin-bottom: 1rem;
  color: var(--text-color);
}

.profile-card {
  display: flex;
  align-items: center;
  gap: 2rem;
  margin-bottom: 2rem;
  padding: 1.5rem;
  background: var(--background-color);
  border-radius: 10px;
  border: 2px solid var(--border-color);
}

#profileImage {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  object-fit: cover;
  border: 4px solid var(--primary-color);
  transition: all 0.3s ease;
}

#profileImage:hover {
  transform: scale(1.1);
  border-color: var(--secondary-color);
}

.info p {
  margin-bottom: 0.5rem;
  font-size: 1.1rem;
}

.edit-section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  align-items: end;
}

input {
  padding: 0.75rem;
  border: 2px solid var(--border-color);
  border-radius: 8px;
  font-size: 1rem;
  background: var(--card-background);
  color: var(--text-color);
  transition: all 0.3s ease;
}

input:focus {
  outline: none;
  border-color: var(--primary-color);
  box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.1);
}

button {
  padding: 0.75rem 1.5rem;
  background: var(--primary-color);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: 600;
}

button:hover {
  background: #2980b9;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(52, 152, 219, 0.3);
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1.5rem;
}

.stat-card {
  text-align: center;
  padding: 1.5rem;
  background: var(--background-color);
  border-radius: 10px;
  border: 2px solid var(--border-color);
  transition: all 0.3s ease;
}

.stat-card:hover {
  border-color: var(--primary-color);
  transform: translateY(-3px);
}

.stat-card h3 {
  font-size: 2rem;
  color: var(--primary-color);
  margin-bottom: 0.5rem;
}

.color-buttons, .mood-buttons {
  display: flex;
  gap: 1rem;
  margin-bottom: 1rem;
  flex-wrap: wrap;
}

.color-btn {
  width: 50px;
  height: 50px;
  border: 3px solid transparent;
  border-radius: 50%;
  cursor: pointer;
  transition: all 0.3s ease;
}

.color-btn:hover, .color-btn.active {
  border-color: var(--text-color);
  transform: scale(1.1);
}

.mood-btn {
  padding: 0.75rem 1rem;
  background: var(--card-background);
  color: var(--text-color);
  border: 2px solid var(--border-color);
  border-radius: 25px;
  font-size: 1rem;
  transition: all 0.3s ease;
}

.mood-btn:hover, .mood-btn.active {
  background: var(--primary-color);
  color: white;
  border-color: var(--primary-color);
}

.mood-display {
  margin-top: 1rem;
  padding: 1rem;
  background: var(--background-color);
  border-radius: 8px;
  border: 2px solid var(--border-color);
}

#currentMood {
  font-size: 1.2rem;
  font-weight: bold;
}

#moodMessage {
  font-style: italic;
  margin-top: 0.5rem;
  color: var(--primary-color);
}

.console-demo {
  background: linear-gradient(135deg, #2c3e50, #34495e);
  color: white;
}

.console-demo h2 {
  color: white;
}

#consolePreview {
  background: #1a1a1a;
  color: #00ff00;
  padding: 1rem;
  border-radius: 8px;
  font-family: 'Courier New', monospace;
  font-size: 0.9rem;
  line-height: 1.4;
  white-space: pre-wrap;
  max-height: 200px;
  overflow-y: auto;
  border: 2px solid #333;
}

footer {
  background: var(--text-color);
  color: var(--background-color);
  text-align: center;
  padding: 2rem;
  margin-top: 2rem;
}

/* Animations */
@keyframes bounce {
  0%, 20%, 50%, 80%, 100% {
    transform: translateY(0);
  }
  40% {
    transform: translateY(-10px);
  }
  60% {
    transform: translateY(-5px);
  }
}

.bounce {
  animation: bounce 0.6s ease-in-out;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.fade-in {
  animation: fadeIn 0.5s ease-out;
}

/* Mobile Responsiveness */
@media (max-width: 768px) {
  header {
    padding: 1rem 0;
  }
  
  #mainTitle {
    font-size: 2rem;
  }
  
  #toggleTheme {
    position: static;
    margin-top: 1rem;
  }
  
  main {
    padding: 1rem;
  }
  
  .profile-card {
    flex-direction: column;
    text-align: center;
  }
  
  .edit-section {
    grid-template-columns: 1fr;
  }
  
  .color-buttons, .mood-buttons {
    justify-content: center;
  }
}`,
        js: `// JavaScript Interactive Profile Demo
console.log('🚀 JavaScript Profile Demo Loading...');

// Global variables
let visitCount = 0;
let updateCount = 0;
let startTime = Date.now();
let currentTheme = 'light';

// User data object
const userData = {
  name: 'John Doe',
  age: 25,
  location: 'New York, NY',
  occupation: 'Web Developer',
  favoriteColor: null,
  currentMood: '😊 Neutral'
};

// Username generator arrays
const adjectives = ['Cool', 'Super', 'Awesome', 'Epic', 'Mighty', 'Swift', 'Clever', 'Brave', 'Stellar', 'Dynamic'];
const nouns = ['Coder', 'Developer', 'Ninja', 'Wizard', 'Master', 'Hero', 'Champion', 'Explorer', 'Creator', 'Builder'];

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
  console.log('✅ DOM Content Loaded - Initializing JavaScript...');
  
  // Initialize the page
  initializePage();
  
  // Set up event listeners
  setupEventListeners();
  
  // Start the time counter
  startTimeCounter();
  
  // Load saved data
  loadSavedData();
  
  console.log('🎉 All systems ready!');
});

// Initialize page elements
function initializePage() {
  console.log('🔧 Initializing page elements...');
  
  // Update visit count
  visitCount = getVisitCount();
  updateElement('visitCount', visitCount);
  
  // Set initial theme
  const savedTheme = localStorage.getItem('profileTheme') || 'light';
  setTheme(savedTheme);
  
  // Display welcome message
  displayWelcomeMessage();
}

// Set up all event listeners
function setupEventListeners() {
  console.log('🔗 Setting up event listeners...');
  
  // Theme toggle
  const themeToggle = document.getElementById('toggleTheme');
  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
  }
  
  // Profile update
  const updateButton = document.getElementById('updateProfile');
  if (updateButton) {
    updateButton.addEventListener('click', updateProfile);
  }
  
  // Color picker
  const colorButtons = document.querySelectorAll('.color-btn');
  colorButtons.forEach(button => {
    button.addEventListener('click', function() {
      selectColor(this.dataset.color);
    });
  });
  
  // Mood tracker
  const moodButtons = document.querySelectorAll('.mood-btn');
  moodButtons.forEach(button => {
    button.addEventListener('click', function() {
      selectMood(this.dataset.mood, this.textContent);
    });
  });
  
  // Username generator
  const generateButton = document.getElementById('generateUsername');
  if (generateButton) {
    generateButton.addEventListener('click', generateUsername);
  }
  
  // Console demo
  const consoleButton = document.getElementById('consoleDemo');
  if (consoleButton) {
    consoleButton.addEventListener('click', runConsoleDemo);
  }
  
  // Input field enhancements
  const inputs = document.querySelectorAll('input[type="text"], input[type="number"]');
  inputs.forEach(input => {
    input.addEventListener('input', function() {
      this.style.borderColor = this.value ? 'var(--secondary-color)' : 'var(--border-color)';
    });
  });
}

// Theme management
function toggleTheme() {
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  setTheme(newTheme);
  
  // Save preference
  localStorage.setItem('profileTheme', newTheme);
  
  // Visual feedback
  const button = document.getElementById('toggleTheme');
  button.classList.add('bounce');
  setTimeout(() => button.classList.remove('bounce'), 600);
  
  console.log(\`🎨 Theme switched to \${newTheme} mode\`);
}

function setTheme(theme) {
  currentTheme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  
  const themeButton = document.getElementById('toggleTheme');
  if (themeButton) {
    themeButton.textContent = theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode';
  }
}

// Profile update functionality
function updateProfile() {
  console.log('👤 Updating profile...');
  
  const inputs = {
    name: document.getElementById('nameInput').value.trim(),
    age: document.getElementById('ageInput').value.trim(),
    location: document.getElementById('locationInput').value.trim(),
    occupation: document.getElementById('occupationInput').value.trim()
  };
  
  // Validation
  if (!inputs.name || !inputs.age) {
    alert('Please enter at least your name and age!');
    return;
  }
  
  if (inputs.age < 18 || inputs.age > 100) {
    alert('Please enter a valid age between 18 and 100!');
    return;
  }
  
  // Update user data
  Object.keys(inputs).forEach(key => {
    if (inputs[key]) {
      userData[key] = inputs[key];
    }
  });
  
  // Update display
  updateElement('userName', userData.name);
  updateElement('userAge', userData.age);
  updateElement('userLocation', userData.location);
  updateElement('userOccupation', userData.occupation);
  
  // Clear inputs
  Object.keys(inputs).forEach(key => {
    document.getElementById(key + 'Input').value = '';
  });
  
  // Update counters
  updateCount++;
  updateElement('updateCount', updateCount);
  updateElement('lastUpdated', new Date().toLocaleString());
  
  // Save to localStorage
  saveUserData();
  
  // Visual feedback
  showSuccessMessage('Profile updated successfully! ✨');
  
  console.log('✅ Profile updated:', userData);
}

// Color selection
function selectColor(color) {
  userData.favoriteColor = color;
  
  // Update UI
  updateElement('selectedColor', color);
  document.documentElement.style.setProperty('--primary-color', color);
  
  // Update button states
  document.querySelectorAll('.color-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  document.querySelector(\`[data-color="\${color}"]\`).classList.add('active');
  
  // Save preference
  localStorage.setItem('favoriteColor', color);
  
  console.log('🎨 Color selected:', color);
}

// Mood selection
function selectMood(emoji, moodName) {
  userData.currentMood = \`\${emoji} \${moodName}\`;
  
  // Update display
  updateElement('currentMood', userData.currentMood);
  
  // Update button states
  document.querySelectorAll('.mood-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  event.target.classList.add('active');
  
  // Show mood message
  const messages = {
    '😀': 'Great! Happiness is contagious! 🌟',
    '😎': 'Looking cool! Stay awesome! ✨',
    '🤔': 'Deep thoughts today? Perfect for learning! 🧠',
    '😴': 'Time for some rest? Don\\'t forget to hydrate! 💧',
    '🎉': 'Excitement is the best energy! Let\\'s go! 🚀'
  };
  
  const message = messages[emoji] || 'Thanks for sharing your mood!';
  updateElement('moodMessage', message);
  
  // Save to localStorage
  localStorage.setItem('currentMood', userData.currentMood);
  
  console.log('😊 Mood updated:', userData.currentMood);
}

// Username generator
function generateUsername() {
  const adjective = adjectives[Math.floor(Math.random() * adjectives.length)];
  const noun = nouns[Math.floor(Math.random() * nouns.length)];
  const number = Math.floor(Math.random() * 999) + 1;
  
  const username = \`\${adjective}\${noun}\${number}\`;
  
  updateElement('generatedName', username);
  
  // Add animation
  const nameElement = document.getElementById('generatedName');
  nameElement.classList.add('fade-in');
  setTimeout(() => nameElement.classList.remove('fade-in'), 500);
  
  console.log('🎲 Generated username:', username);
}

// Console demonstration
function runConsoleDemo() {
  console.log('=== JavaScript Console Demo ===');
  console.log('Current user data:', userData);
  console.log('Visit count:', visitCount);
  console.log('Theme:', currentTheme);
  console.log('Time on page:', Math.floor((Date.now() - startTime) / 1000), 'seconds');
  
  // Different console methods
  console.info('ℹ️ This is an info message');
  console.warn('⚠️ This is a warning message');
  console.error('❌ This is an error message (don\\'t worry, it\\'s just a demo!)');
  
  // Console table
  console.table([
    {property: 'Name', value: userData.name},
    {property: 'Age', value: userData.age},
    {property: 'Location', value: userData.location}
  ]);
  
  // Update the preview area
  const preview = document.getElementById('consolePreview');
  if (preview) {
    const output = \`=== JavaScript Console Demo ===
Current user data: {name: "\${userData.name}", age: \${userData.age}}
Visit count: \${visitCount}
Theme: \${currentTheme}
Time on page: \${Math.floor((Date.now() - startTime) / 1000)} seconds

ℹ️ This is an info message
⚠️ This is a warning message  
❌ This is an error message (demo only!)

Check the browser console (F12) for more details!\`;
    
    preview.textContent = output;
  }
  
  alert('Check the browser console (F12) to see all the JavaScript messages! 🔍');
}

// Time counter
function startTimeCounter() {
  setInterval(() => {
    const timeSpent = Math.floor((Date.now() - startTime) / 1000);
    updateElement('timeSpent', timeSpent);
  }, 1000);
}

// Visit count management
function getVisitCount() {
  let count = localStorage.getItem('visitCount') || 0;
  count = parseInt(count) + 1;
  localStorage.setItem('visitCount', count);
  return count;
}

// Utility functions
function updateElement(id, content) {
  const element = document.getElementById(id);
  if (element) {
    element.textContent = content;
  }
}

function showSuccessMessage(message) {
  // Create temporary success message
  const successDiv = document.createElement('div');
  successDiv.style.cssText = \`
    position: fixed;
    top: 20px;
    right: 20px;
    background: var(--secondary-color);
    color: white;
    padding: 1rem 2rem;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    z-index: 1000;
    font-weight: 600;
    animation: fadeIn 0.3s ease-out;
  \`;
  successDiv.textContent = message;
  
  document.body.appendChild(successDiv);
  
  setTimeout(() => {
    successDiv.style.animation = 'fadeIn 0.3s ease-out reverse';
    setTimeout(() => successDiv.remove(), 300);
  }, 3000);
}

function displayWelcomeMessage() {
  console.log('👋 Welcome to the Interactive JavaScript Profile Demo!');
  console.log('🔍 Open the developer tools (F12) to see JavaScript in action');
  console.log('💡 Try updating your profile, changing colors, and selecting moods');
  console.log('📊 Your interactions are being tracked and saved locally');
}

// Data persistence
function saveUserData() {
  localStorage.setItem('userData', JSON.stringify(userData));
  localStorage.setItem('updateCount', updateCount);
}

function loadSavedData() {
  // Load user data
  const saved = localStorage.getItem('userData');
  if (saved) {
    const parsedData = JSON.parse(saved);
    Object.assign(userData, parsedData);
    
    // Update display
    updateElement('userName', userData.name);
    updateElement('userAge', userData.age);
    updateElement('userLocation', userData.location);
    updateElement('userOccupation', userData.occupation);
  }
  
  // Load favorite color
  const savedColor = localStorage.getItem('favoriteColor');
  if (savedColor) {
    selectColor(savedColor);
  }
  
  // Load mood
  const savedMood = localStorage.getItem('currentMood');
  if (savedMood) {
    userData.currentMood = savedMood;
    updateElement('currentMood', savedMood);
  }
  
  // Load update count
  const savedUpdateCount = localStorage.getItem('updateCount');
  if (savedUpdateCount) {
    updateCount = parseInt(savedUpdateCount);
    updateElement('updateCount', updateCount);
  }
  
  console.log('📥 Loaded saved data:', userData);
}

// Error handling
window.addEventListener('error', function(e) {
  console.error('JavaScript Error:', e.error);
  console.log('Don\\'t worry! This is part of learning JavaScript 🎓');
});

// Log when page is fully loaded
window.addEventListener('load', function() {
  console.log('🏁 Page fully loaded and ready!');
  console.log('💻 Try interacting with different elements to see JavaScript in action');
});`
      },
      hints: [
        "Use console.log() to debug and understand your code",
        "Always check if elements exist before manipulating them",
        "Use addEventListener() instead of inline event handlers",
        "Store user preferences in localStorage",
        "Use template literals for dynamic strings"
      ],
      challenges: [
        "Add form validation with custom error messages",
        "Create a simple calculator with JavaScript",
        "Build a random quote generator",
        "Add keyboard shortcuts for common actions"
      ]
    },
    homework: {
      description: "Build an interactive todo list application using JavaScript fundamentals.",
      tasks: [
        {
          title: "Create Todo List Structure",
          description: "Build the HTML structure and basic JavaScript for a todo list.",
          requirements: [
            "HTML structure with input field and todo list container",
            "JavaScript to add new todos",
            "Local storage to persist todos",
            "Mark todos as complete/incomplete"
          ]
        },
        {
          title: "Add Interactive Features",
          description: "Enhance the todo list with JavaScript interactions.",
          requirements: [
            "Delete todos functionality",
            "Edit existing todos",
            "Filter todos (all, active, completed)",
            "Counter showing remaining tasks"
          ]
        },
        {
          title: "Implement Data Management",
          description: "Use JavaScript objects and arrays to manage todo data.",
          requirements: [
            "Each todo as an object with id, text, completed properties",
            "Array methods to manipulate todo list",
            "Save and load from localStorage",
            "Handle edge cases and validation"
          ]
        }
      ],
      rubric: {
        "JavaScript Fundamentals (35%)": "Proper use of variables, functions, and basic syntax",
        "DOM Manipulation (30%)": "Effective use of DOM methods and event handling",
        "Data Management (20%)": "Proper use of objects, arrays, and localStorage",
        "User Experience (15%)": "Intuitive interface and good error handling"
      },
      hints: [
        "Use getElementById and querySelector to find elements",
        "Create functions for each major action (add, delete, edit)",
        "Use JSON.stringify() and JSON.parse() for localStorage",
        "Always validate user input before processing"
      ]
    },
    quiz: {
      questions: [
        {
          question: "What's the difference between 'let', 'const', and 'var'?",
          options: [
            "No difference, they're interchangeable",
            "let/const are block-scoped, var is function-scoped",
            "var is the newest, let/const are deprecated",
            "Only var can store numbers"
          ],
          correct: "let/const are block-scoped, var is function-scoped",
          explanation: "'let' and 'const' are block-scoped and don't hoist, while 'var' is function-scoped and hoists. 'const' creates constants that can't be reassigned."
        },
        {
          question: "How do you safely manipulate DOM elements?",
          options: [
            "Directly access them without checking",
            "Use document.write() for all changes",
            "Check if elements exist before manipulating them",
            "Always use innerHTML for everything"
          ],
          correct: "Check if elements exist before manipulating them",
          explanation: "Always check if DOM elements exist (if (element)) before manipulating them to avoid errors, and wait for DOMContentLoaded event."
        },
        {
          question: "What is the purpose of console.log()?",
          options: [
            "To display messages to users",
            "To debug and output information for developers",
            "To style web pages",
            "To store data permanently"
          ],
          correct: "To debug and output information for developers",
          explanation: "console.log() is a debugging tool that outputs information to the browser's developer console, helping developers understand code execution."
        },
        {
          question: "When should you use addEventListener()?",
          options: [
            "Only for button clicks",
            "For any user interaction you want to handle",
            "Only for form submissions",
            "Never, inline handlers are better"
          ],
          correct: "For any user interaction you want to handle",
          explanation: "addEventListener() is the modern way to handle any user interaction (clicks, form submissions, key presses, etc.) and allows multiple listeners per event."
        }
      ]
    },
    flowchart: `
graph TD
    A[User Visits Page] --> B[JavaScript Loads]
    B --> C[DOM Content Loaded Event]
    C --> D[Initialize Variables]
    D --> E[Set Up Event Listeners]
    E --> F[Page Ready for Interaction]
    F --> G{User Interaction}
    G -->|Click| H[Handle Click Event]
    G -->|Input| I[Handle Input Event]
    G -->|Form Submit| J[Handle Form Event]
    H --> K[Update DOM]
    I --> K
    J --> K
    K --> L[Save to Local Storage]
    L --> F
    
    style A fill:#e1f5fe
    style F fill:#c8e6c9
    style K fill:#fff3e0
`,
    teacherNotes: {
      demoSteps: [
        "Start with browser console open to show live JavaScript execution",
        "Demonstrate variables and basic data types with console.log",
        "Show DOM selection and manipulation with simple examples",
        "Add event listeners live and test immediately",
        "Demonstrate localStorage saving and loading",
        "Show debugging techniques with console and dev tools"
      ],
      commonPitfalls: [
        "Trying to manipulate DOM before it's loaded",
        "Forgetting to check if elements exist",
        "Not understanding variable scope differences",
        "Mixing up = (assignment) and == (comparison)",
        "Not handling user input validation"
      ],
      timing: "30 minutes theory, 60 minutes hands-on practice, 30 minutes debugging and Q&A",
      extensions: [
        "Introduce ES6 features like arrow functions and destructuring",
        "Show advanced console methods (table, group, time)",
        "Demonstrate JavaScript modules and imports",
        "Explore browser developer tools in depth"
      ]
    }
  },

  // For brevity, I'll add a final day example (Day 12)
  {
    id: 12,
    title: "Final Project & Deployment",
    goal: "Create and deploy a complete web application showcasing all learned skills",
    difficulty: "Intermediate",
    estimatedTime: "180 minutes",
    checklist: [
      "Plan and design final project",
      "Implement HTML, CSS, and JavaScript features",
      "Test across different devices and browsers",
      "Deploy to GitHub Pages or Netlify"
    ],
    theory: [
      {
        title: "Project Planning and Architecture",
        content: "A successful web project requires careful planning and structure. Start with defining your project's purpose, target audience, and core features. Create wireframes or mockups to visualize the user interface. Plan your file structure, considering maintainability and scalability. Think about responsive design, accessibility, and performance from the beginning. Use version control (Git) to track changes and enable collaboration.",
        codeExample: {
          code: `// Project structure example
project-root/
├── index.html              // Main page
├── about.html              // About page  
├── contact.html            // Contact page
├── assets/
│   ├── css/
│   │   ├── main.css        // Main styles
│   │   ├── responsive.css  // Media queries
│   │   └── components.css  // Reusable components
│   ├── js/
│   │   ├── main.js         // Main functionality
│   │   ├── utils.js        // Utility functions
│   │   └── components/     // Component modules
│   │       ├── nav.js
│   │       ├── form.js
│   │       └── gallery.js
│   ├── images/
│   │   ├── hero.jpg
│   │   ├── gallery/
│   │   └── icons/
│   └── data/
│       └── content.json    // Dynamic content
├── README.md               // Documentation
└── .gitignore              // Git ignore file

// Main JavaScript structure
class WebApp {
  constructor() {
    this.init();
  }
  
  init() {
    this.setupEventListeners();
    this.loadContent();
    this.initializeComponents();
  }
  
  setupEventListeners() {
    // Event handling logic
  }
  
  loadContent() {
    // Dynamic content loading
  }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  new WebApp();
});`,
          language: "javascript",
          explanation: "This example shows a well-organized project structure with separate folders for assets, modular JavaScript files, and a main app class that initializes everything. This approach makes code maintainable and scalable."
        }
      }
    ],
    practical: {
      instructions: "Create a complete business website with multiple pages, interactive features, and responsive design.",
      defaultCode: {
        html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Modern Web Solutions - Professional web development services">
  <title>Modern Web Solutions</title>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
</head>
<body>
  <!-- Navigation -->
  <nav class="navbar" id="navbar">
    <div class="nav-container">
      <div class="nav-logo">
        <a href="#home">WebSolutions</a>
      </div>
      <ul class="nav-menu">
        <li class="nav-item">
          <a href="#home" class="nav-link">Home</a>
        </li>
        <li class="nav-item">
          <a href="#services" class="nav-link">Services</a>
        </li>
        <li class="nav-item">
          <a href="#portfolio" class="nav-link">Portfolio</a>
        </li>
        <li class="nav-item">
          <a href="#about" class="nav-link">About</a>
        </li>
        <li class="nav-item">
          <a href="#contact" class="nav-link">Contact</a>
        </li>
        <li class="nav-item">
          <button class="theme-toggle" id="themeToggle">
            <i class="fas fa-moon"></i>
          </button>
        </li>
      </ul>
      <div class="hamburger" id="hamburger">
        <span class="bar"></span>
        <span class="bar"></span>
        <span class="bar"></span>
      </div>
    </div>
  </nav>

  <!-- Hero Section -->
  <section id="home" class="hero">
    <div class="hero-container">
      <div class="hero-content">
        <h1 class="hero-title">
          <span class="typing-animation">Modern Web Solutions</span>
        </h1>
        <p class="hero-subtitle">
          Creating beautiful, responsive, and functional websites that help your business grow
        </p>
        <div class="hero-buttons">
          <a href="#services" class="btn btn-primary">Our Services</a>
          <a href="#portfolio" class="btn btn-secondary">View Portfolio</a>
        </div>
      </div>
      <div class="hero-image">
        <img src="https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Web development illustration">
      </div>
    </div>
    <div class="scroll-indicator">
      <div class="scroll-arrow"></div>
    </div>
  </section>

  <!-- Services Section -->
  <section id="services" class="services">
    <div class="container">
      <h2 class="section-title">Our Services</h2>
      <div class="services-grid">
        <div class="service-card" data-aos="fade-up">
          <div class="service-icon">
            <i class="fas fa-laptop-code"></i>
          </div>
          <h3>Web Development</h3>
          <p>Custom websites built with modern technologies, optimized for performance and SEO.</p>
          <ul class="service-features">
            <li>Responsive Design</li>
            <li>SEO Optimized</li>
            <li>Fast Loading</li>
            <li>Cross-browser Compatible</li>
          </ul>
        </div>
        
        <div class="service-card" data-aos="fade-up" data-aos-delay="100">
          <div class="service-icon">
            <i class="fas fa-mobile-alt"></i>
          </div>
          <h3>Mobile-First Design</h3>
          <p>Websites that look and work perfectly on all devices, from smartphones to desktops.</p>
          <ul class="service-features">
            <li>Touch-Friendly Interface</li>
            <li>Optimized Performance</li>
            <li>Progressive Web Apps</li>
            <li>Offline Functionality</li>
          </ul>
        </div>
        
        <div class="service-card" data-aos="fade-up" data-aos-delay="200">
          <div class="service-icon">
            <i class="fas fa-search"></i>
          </div>
          <h3>SEO Optimization</h3>
          <p>Improve your search engine rankings and drive more organic traffic to your site.</p>
          <ul class="service-features">
            <li>Keyword Research</li>
            <li>Technical SEO</li>
            <li>Content Optimization</li>
            <li>Performance Monitoring</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <!-- Portfolio Section -->
  <section id="portfolio" class="portfolio">
    <div class="container">
      <h2 class="section-title">Featured Projects</h2>
      <div class="portfolio-filters">
        <button class="filter-btn active" data-filter="all">All</button>
        <button class="filter-btn" data-filter="web">Web Apps</button>
        <button class="filter-btn" data-filter="mobile">Mobile</button>
        <button class="filter-btn" data-filter="ecommerce">E-commerce</button>
      </div>
      
      <div class="portfolio-grid" id="portfolioGrid">
        <div class="portfolio-item" data-category="web">
          <div class="portfolio-image">
            <img src="https://images.pexels.com/photos/326503/pexels-photo-326503.jpeg?auto=compress&cs=tinysrgb&w=400" alt="Project 1">
            <div class="portfolio-overlay">
              <div class="portfolio-content">
                <h3>E-learning Platform</h3>
                <p>Interactive online learning platform with video courses and progress tracking.</p>
                <div class="portfolio-tags">
                  <span>React</span>
                  <span>Node.js</span>
                  <span>MongoDB</span>
                </div>
                <div class="portfolio-links">
                  <a href="#" class="btn-icon" title="View Live"><i class="fas fa-external-link-alt"></i></a>
                  <a href="#" class="btn-icon" title="View Code"><i class="fab fa-github"></i></a>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div class="portfolio-item" data-category="ecommerce">
          <div class="portfolio-image">
            <img src="https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=400" alt="Project 2">
            <div class="portfolio-overlay">
              <div class="portfolio-content">
                <h3>Fashion Store</h3>
                <p>Modern e-commerce website with shopping cart and payment integration.</p>
                <div class="portfolio-tags">
                  <span>JavaScript</span>
                  <span>CSS Grid</span>
                  <span>Stripe API</span>
                </div>
                <div class="portfolio-links">
                  <a href="#" class="btn-icon" title="View Live"><i class="fas fa-external-link-alt"></i></a>
                  <a href="#" class="btn-icon" title="View Code"><i class="fab fa-github"></i></a>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div class="portfolio-item" data-category="mobile">
          <div class="portfolio-image">
            <img src="https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=400" alt="Project 3">
            <div class="portfolio-overlay">
              <div class="portfolio-content">
                <h3>Task Management App</h3>
                <p>Mobile-first productivity app with drag-and-drop functionality.</p>
                <div class="portfolio-tags">
                  <span>PWA</span>
                  <span>LocalStorage</span>
                  <span>Service Workers</span>
                </div>
                <div class="portfolio-links">
                  <a href="#" class="btn-icon" title="View Live"><i class="fas fa-external-link-alt"></i></a>
                  <a href="#" class="btn-icon" title="View Code"><i class="fab fa-github"></i></a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- About Section -->
  <section id="about" class="about">
    <div class="container">
      <div class="about-content">
        <div class="about-text">
          <h2 class="section-title">About Us</h2>
          <p class="lead">We're passionate web developers dedicated to creating exceptional digital experiences.</p>
          <p>With years of experience in web development, we specialize in building modern, responsive websites that not only look great but also perform exceptionally well. Our team stays up-to-date with the latest technologies and best practices to deliver cutting-edge solutions.</p>
          
          <div class="skills-grid">
            <div class="skill-item">
              <div class="skill-icon">
                <i class="fab fa-html5"></i>
              </div>
              <div class="skill-info">
                <h4>HTML5 & CSS3</h4>
                <p>Modern markup and styling</p>
              </div>
            </div>
            
            <div class="skill-item">
              <div class="skill-icon">
                <i class="fab fa-js-square"></i>
              </div>
              <div class="skill-info">
                <h4>JavaScript ES6+</h4>
                <p>Interactive functionality</p>
              </div>
            </div>
            
            <div class="skill-item">
              <div class="skill-icon">
                <i class="fab fa-react"></i>
              </div>
              <div class="skill-info">
                <h4>React & Vue.js</h4>
                <p>Modern frameworks</p>
              </div>
            </div>
            
            <div class="skill-item">
              <div class="skill-icon">
                <i class="fas fa-server"></i>
              </div>
              <div class="skill-info">
                <h4>Backend Development</h4>
                <p>Full-stack solutions</p>
              </div>
            </div>
          </div>
        </div>
        
        <div class="about-stats">
          <div class="stat-item">
            <div class="stat-number" data-target="150">0</div>
            <div class="stat-label">Projects Completed</div>
          </div>
          <div class="stat-item">
            <div class="stat-number" data-target="98">0</div>
            <div class="stat-label">Client Satisfaction</div>
          </div>
          <div class="stat-item">
            <div class="stat-number" data-target="5">0</div>
            <div class="stat-label">Years Experience</div>
          </div>
          <div class="stat-item">
            <div class="stat-number" data-target="24">0</div>
            <div class="stat-label">Support Hours</div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Contact Section -->
  <section id="contact" class="contact">
    <div class="container">
      <h2 class="section-title">Get In Touch</h2>
      <div class="contact-content">
        <div class="contact-info">
          <h3>Let's Start a Project Together</h3>
          <p>Ready to bring your ideas to life? We'd love to hear from you and discuss how we can help your business grow with a stunning website.</p>
          
          <div class="contact-details">
            <div class="contact-item">
              <div class="contact-icon">
                <i class="fas fa-envelope"></i>
              </div>
              <div class="contact-text">
                <h4>Email Us</h4>
                <p>hello@websolutions.com</p>
              </div>
            </div>
            
            <div class="contact-item">
              <div class="contact-icon">
                <i class="fas fa-phone"></i>
              </div>
              <div class="contact-text">
                <h4>Call Us</h4>
                <p>+1 (555) 123-4567</p>
              </div>
            </div>
            
            <div class="contact-item">
              <div class="contact-icon">
                <i class="fas fa-map-marker-alt"></i>
              </div>
              <div class="contact-text">
                <h4>Visit Us</h4>
                <p>123 Web Street, Digital City, DC 12345</p>
              </div>
            </div>
          </div>
          
          <div class="social-links">
            <a href="#" class="social-link"><i class="fab fa-twitter"></i></a>
            <a href="#" class="social-link"><i class="fab fa-linkedin"></i></a>
            <a href="#" class="social-link"><i class="fab fa-github"></i></a>
            <a href="#" class="social-link"><i class="fab fa-dribbble"></i></a>
          </div>
        </div>
        
        <form class="contact-form" id="contactForm">
          <div class="form-group">
            <input type="text" id="name" name="name" required>
            <label for="name">Your Name</label>
          </div>
          
          <div class="form-group">
            <input type="email" id="email" name="email" required>
            <label for="email">Your Email</label>
          </div>
          
          <div class="form-group">
            <input type="text" id="subject" name="subject" required>
            <label for="subject">Subject</label>
          </div>
          
          <div class="form-group">
            <textarea id="message" name="message" required></textarea>
            <label for="message">Your Message</label>
          </div>
          
          <button type="submit" class="btn btn-primary">
            <span class="btn-text">Send Message</span>
            <span class="btn-loading">
              <i class="fas fa-spinner fa-spin"></i>
            </span>
          </button>
        </form>
      </div>
    </div>
  </section>

  <!-- Footer -->
  <footer class="footer">
    <div class="container">
      <div class="footer-content">
        <div class="footer-section">
          <h3>WebSolutions</h3>
          <p>Creating beautiful, functional websites that help businesses succeed in the digital world.</p>
        </div>
        
        <div class="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#portfolio">Portfolio</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
        
        <div class="footer-section">
          <h4>Services</h4>
          <ul>
            <li><a href="#">Web Development</a></li>
            <li><a href="#">Mobile Design</a></li>
            <li><a href="#">SEO Optimization</a></li>
            <li><a href="#">Maintenance</a></li>
          </ul>
        </div>
        
        <div class="footer-section">
          <h4>Newsletter</h4>
          <p>Subscribe to get updates on our latest projects and web development tips.</p>
          <form class="newsletter-form" id="newsletterForm">
            <input type="email" placeholder="Your email" required>
            <button type="submit">Subscribe</button>
          </form>
        </div>
      </div>
      
      <div class="footer-bottom">
        <p>&copy; 2025 WebSolutions. All rights reserved.</p>
        <p>Built with ❤️ using HTML, CSS & JavaScript</p>
      </div>
    </div>
  </footer>

  <!-- Back to Top Button -->
  <button class="back-to-top" id="backToTop">
    <i class="fas fa-arrow-up"></i>
  </button>
</body>
</html>`,
        css: `/* Reset and Base Styles */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

:root {
  /* Light Theme Colors */
  --primary-color: #3498db;
  --secondary-color: #2ecc71;
  --accent-color: #e74c3c;
  --dark-color: #2c3e50;
  --light-color: #ecf0f1;
  --text-color: #333;
  --text-light: #666;
  --bg-color: #ffffff;
  --bg-secondary: #f8f9fa;
  --border-color: #e1e5e9;
  --shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  --shadow-hover: 0 5px 20px rgba(0, 0, 0, 0.2);
  
  /* Typography */
  --font-primary: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  --font-secondary: Georgia, serif;
  
  /* Spacing */
  --spacing-xs: 0.5rem;
  --spacing-sm: 1rem;
  --spacing-md: 2rem;
  --spacing-lg: 3rem;
  --spacing-xl: 4rem;
  
  /* Transitions */
  --transition: all 0.3s ease;
  --transition-fast: all 0.15s ease;
}

/* Dark Theme */
[data-theme="dark"] {
  --text-color: #ecf0f1;
  --text-light: #bdc3c7;
  --bg-color: #2c3e50;
  --bg-secondary: #34495e;
  --border-color: #4a6741;
  --shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: var(--font-primary);
  line-height: 1.6;
  color: var(--text-color);
  background-color: var(--bg-color);
  transition: var(--transition);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--spacing-sm);
}

/* Typography */
h1, h2, h3, h4, h5, h6 {
  line-height: 1.2;
  margin-bottom: var(--spacing-sm);
  color: var(--text-color);
}

h1 { font-size: 3rem; font-weight: 700; }
h2 { font-size: 2.5rem; font-weight: 600; }
h3 { font-size: 2rem; font-weight: 600; }
h4 { font-size: 1.5rem; font-weight: 500; }

p {
  margin-bottom: var(--spacing-sm);
  color: var(--text-light);
}

.lead {
  font-size: 1.25rem;
  font-weight: 300;
  margin-bottom: var(--spacing-md);
}

/* Buttons */
.btn {
  display: inline-block;
  padding: 0.75rem 1.5rem;
  font-size: 1rem;
  font-weight: 500;
  text-decoration: none;
  border: none;
  border-radius: 50px;
  cursor: pointer;
  transition: var(--transition);
  position: relative;
  overflow: hidden;
}

.btn-primary {
  background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
  color: white;
}

.btn-primary:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-hover);
}

.btn-secondary {
  background: transparent;
  color: var(--primary-color);
  border: 2px solid var(--primary-color);
}

.btn-secondary:hover {
  background: var(--primary-color);
  color: white;
  transform: translateY(-3px);
}

.btn-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  color: white;
  text-decoration: none;
  transition: var(--transition);
}

.btn-icon:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: translateY(-2px);
}

/* Navigation */
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  background: var(--bg-color);
  backdrop-filter: blur(10px);
  box-shadow: var(--shadow);
  z-index: 1000;
  transition: var(--transition);
}

.navbar.scrolled {
  background: rgba(255, 255, 255, 0.95);
}

.nav-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.nav-logo a {
  font-size: 1.5rem;
  font-weight: bold;
  text-decoration: none;
  background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.nav-menu {
  display: flex;
  list-style: none;
  gap: var(--spacing-md);
  align-items: center;
}

.nav-link {
  text-decoration: none;
  color: var(--text-color);
  font-weight: 500;
  transition: var(--transition);
  position: relative;
}

.nav-link:hover,
.nav-link.active {
  color: var(--primary-color);
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: -5px;
  left: 0;
  width: 0;
  height: 2px;
  background: var(--primary-color);
  transition: width 0.3s ease;
}

.nav-link:hover::after,
.nav-link.active::after {
  width: 100%;
}

.theme-toggle {
  background: none;
  border: none;
  color: var(--text-color);
  font-size: 1.2rem;
  cursor: pointer;
  padding: 0.5rem;
  border-radius: 50%;
  transition: var(--transition);
}

.theme-toggle:hover {
  background: var(--bg-secondary);
}

.hamburger {
  display: none;
  flex-direction: column;
  cursor: pointer;
  padding: 0.5rem;
}

.bar {
  width: 25px;
  height: 3px;
  background: var(--text-color);
  margin: 3px 0;
  transition: var(--transition);
}

/* Hero Section */
.hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  background: linear-gradient(135deg, var(--bg-color) 0%, var(--bg-secondary) 100%);
  position: relative;
  overflow: hidden;
}

.hero::before {
  content: '';
  position: absolute;
  top: -50%;
  right: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle, rgba(52, 152, 219, 0.1) 0%, transparent 70%);
  animation: float 20s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translate(0, 0) rotate(0deg); }
  50% { transform: translate(-20px, -20px) rotate(5deg); }
}

.hero-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-xl);
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--spacing-md);
  position: relative;
  z-index: 2;
}

.hero-title {
  font-size: 4rem;
  font-weight: 700;
  margin-bottom: var(--spacing-md);
  background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.typing-animation {
  border-right: 3px solid var(--primary-color);
  animation: blink 1s step-end infinite;
}

@keyframes blink {
  from, to { border-color: transparent; }
  50% { border-color: var(--primary-color); }
}

.hero-subtitle {
  font-size: 1.25rem;
  margin-bottom: var(--spacing-lg);
  max-width: 500px;
}

.hero-buttons {
  display: flex;
  gap: var(--spacing-sm);
  flex-wrap: wrap;
}

.hero-image img {
  width: 100%;
  height: auto;
  border-radius: 20px;
  box-shadow: var(--shadow-hover);
  transition: var(--transition);
}

.hero-image img:hover {
  transform: scale(1.05);
}

.scroll-indicator {
  position: absolute;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
}

.scroll-arrow {
  width: 30px;
  height: 30px;
  border-right: 2px solid var(--primary-color);
  border-bottom: 2px solid var(--primary-color);
  transform: rotate(45deg);
  animation: bounce 2s infinite;
}

@keyframes bounce {
  0%, 20%, 50%, 80%, 100% { transform: rotate(45deg) translateY(0); }
  40% { transform: rotate(45deg) translateY(-10px); }
  60% { transform: rotate(45deg) translateY(-5px); }
}

/* Section Styles */
section {
  padding: var(--spacing-xl) 0;
}

.section-title {
  text-align: center;
  margin-bottom: var(--spacing-xl);
  position: relative;
}

.section-title::after {
  content: '';
  position: absolute;
  bottom: -10px;
  left: 50%;
  transform: translateX(-50%);
  width: 60px;
  height: 4px;
  background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
  border-radius: 2px;
}

/* Services Section */
.services {
  background: var(--bg-secondary);
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: var(--spacing-lg);
  margin-top: var(--spacing-lg);
}

.service-card {
  background: var(--bg-color);
  padding: var(--spacing-lg);
  border-radius: 15px;
  box-shadow: var(--shadow);
  text-align: center;
  transition: var(--transition);
  position: relative;
  overflow: hidden;
}

.service-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 5px;
  background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
}

.service-card:hover {
  transform: translateY(-10px);
  box-shadow: var(--shadow-hover);
}

.service-icon {
  font-size: 3rem;
  color: var(--primary-color);
  margin-bottom: var(--spacing-sm);
}

.service-card h3 {
  margin-bottom: var(--spacing-sm);
}

.service-features {
  list-style: none;
  margin-top: var(--spacing-sm);
}

.service-features li {
  padding: 0.25rem 0;
  color: var(--text-light);
}

.service-features li::before {
  content: '✓';
  color: var(--secondary-color);
  font-weight: bold;
  margin-right: 0.5rem;
}

/* Portfolio Section */
.portfolio-filters {
  display: flex;
  justify-content: center;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-lg);
  flex-wrap: wrap;
}

.filter-btn {
  padding: 0.5rem 1rem;
  background: transparent;
  border: 2px solid var(--border-color);
  border-radius: 25px;
  color: var(--text-color);
  cursor: pointer;
  transition: var(--transition);
}

.filter-btn.active,
.filter-btn:hover {
  background: var(--primary-color);
  color: white;
  border-color: var(--primary-color);
}

.portfolio-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: var(--spacing-lg);
}

.portfolio-item {
  position: relative;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: var(--shadow);
  transition: var(--transition);
}

.portfolio-item:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-hover);
}

.portfolio-image {
  position: relative;
  overflow: hidden;
}

.portfolio-image img {
  width: 100%;
  height: 250px;
  object-fit: cover;
  transition: var(--transition);
}

.portfolio-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, rgba(52, 152, 219, 0.9), rgba(46, 204, 113, 0.9));
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: var(--transition);
}

.portfolio-item:hover .portfolio-overlay {
  opacity: 1;
}

.portfolio-item:hover img {
  transform: scale(1.1);
}

.portfolio-content {
  text-align: center;
  color: white;
  padding: var(--spacing-sm);
}

.portfolio-tags {
  display: flex;
  gap: 0.5rem;
  justify-content: center;
  margin: var(--spacing-sm) 0;
  flex-wrap: wrap;
}

.portfolio-tags span {
  background: rgba(255, 255, 255, 0.2);
  padding: 0.25rem 0.75rem;
  border-radius: 15px;
  font-size: 0.875rem;
}

.portfolio-links {
  display: flex;
  gap: var(--spacing-sm);
  justify-content: center;
  margin-top: var(--spacing-sm);
}

/* About Section */
.about {
  background: var(--bg-secondary);
}

.about-content {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: var(--spacing-xl);
  align-items: start;
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--spacing-md);
  margin-top: var(--spacing-lg);
}

.skill-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-sm);
  background: var(--bg-color);
  border-radius: 10px;
  box-shadow: var(--shadow);
  transition: var(--transition);
}

.skill-item:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-hover);
}

.skill-icon {
  font-size: 2rem;
  color: var(--primary-color);
}

.about-stats {
  display: grid;
  gap: var(--spacing-md);
}

.stat-item {
  text-align: center;
  padding: var(--spacing-md);
  background: var(--bg-color);
  border-radius: 15px;
  box-shadow: var(--shadow);
}

.stat-number {
  font-size: 2.5rem;
  font-weight: bold;
  color: var(--primary-color);
  display: block;
}

.stat-label {
  color: var(--text-light);
  font-size: 0.875rem;
  margin-top: 0.5rem;
}

/* Contact Section */
.contact-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-xl);
  margin-top: var(--spacing-lg);
}

.contact-details {
  margin: var(--spacing-lg) 0;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-md);
  padding: var(--spacing-sm);
  border-radius: 10px;
  transition: var(--transition);
}

.contact-item:hover {
  background: var(--bg-secondary);
}

.contact-icon {
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
}

.social-links {
  display: flex;
  gap: var(--spacing-sm);
  margin-top: var(--spacing-lg);
}

.social-link {
  width: 50px;
  height: 50px;
  background: var(--bg-secondary);
  color: var(--text-color);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  transition: var(--transition);
}

.social-link:hover {
  background: var(--primary-color);
  color: white;
  transform: translateY(-3px);
}

/* Contact Form */
.contact-form {
  background: var(--bg-secondary);
  padding: var(--spacing-lg);
  border-radius: 15px;
  box-shadow: var(--shadow);
}

.form-group {
  position: relative;
  margin-bottom: var(--spacing-md);
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 1rem;
  border: 2px solid var(--border-color);
  border-radius: 10px;
  background: var(--bg-color);
  color: var(--text-color);
  font-size: 1rem;
  transition: var(--transition);
  outline: none;
}

.form-group input:focus,
.form-group textarea:focus {
  border-color: var(--primary-color);
  box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.1);
}

.form-group label {
  position: absolute;
  top: 1rem;
  left: 1rem;
  color: var(--text-light);
  font-size: 1rem;
  transition: var(--transition);
  pointer-events: none;
}

.form-group input:focus + label,
.form-group input:valid + label,
.form-group textarea:focus + label,
.form-group textarea:valid + label {
  top: -0.5rem;
  left: 0.75rem;
  font-size: 0.875rem;
  color: var(--primary-color);
  background: var(--bg-secondary);
  padding: 0 0.5rem;
}

.form-group textarea {
  min-height: 120px;
  resize: vertical;
}

.contact-form .btn {
  width: 100%;
  position: relative;
  overflow: hidden;
}

.btn-loading {
  display: none;
}

.btn.loading .btn-text {
  display: none;
}

.btn.loading .btn-loading {
  display: inline-block;
}

/* Footer */
.footer {
  background: var(--dark-color);
  color: var(--light-color);
  padding: var(--spacing-xl) 0 var(--spacing-md);
}

.footer-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: var(--spacing-lg);
  margin-bottom: var(--spacing-lg);
}

.footer-section h3,
.footer-section h4 {
  color: white;
  margin-bottom: var(--spacing-sm);
}

.footer-section ul {
  list-style: none;
}

.footer-section ul li {
  margin-bottom: 0.5rem;
}

.footer-section a {
  color: var(--light-color);
  text-decoration: none;
  transition: var(--transition);
}

.footer-section a:hover {
  color: var(--primary-color);
}

.newsletter-form {
  display: flex;
  gap: 0.5rem;
  margin-top: var(--spacing-sm);
}

.newsletter-form input {
  flex: 1;
  padding: 0.75rem;
  border: none;
  border-radius: 5px;
  background: rgba(255, 255, 255, 0.1);
  color: white;
  outline: none;
}

.newsletter-form input::placeholder {
  color: rgba(255, 255, 255, 0.7);
}

.newsletter-form button {
  padding: 0.75rem 1rem;
  background: var(--primary-color);
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  transition: var(--transition);
}

.newsletter-form button:hover {
  background: #2980b9;
}

.footer-bottom {
  text-align: center;
  padding-top: var(--spacing-md);
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.7);
}

/* Back to Top Button */
.back-to-top {
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  width: 50px;
  height: 50px;
  background: var(--primary-color);
  color: white;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  opacity: 0;
  visibility: hidden;
  transition: var(--transition);
  z-index: 1000;
}

.back-to-top.visible {
  opacity: 1;
  visibility: visible;
}

.back-to-top:hover {
  background: #2980b9;
  transform: translateY(-3px);
}

/* Animations */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

[data-aos="fade-up"] {
  animation: fadeInUp 0.6s ease-out;
}

/* Responsive Design */
@media (max-width: 768px) {
  .hamburger {
    display: flex;
  }
  
  .nav-menu {
    position: fixed;
    left: -100%;
    top: 70px;
    flex-direction: column;
    background-color: var(--bg-color);
    width: 100%;
    text-align: center;
    transition: 0.3s;
    box-shadow: var(--shadow);
    padding: var(--spacing-md) 0;
  }
  
  .nav-menu.active {
    left: 0;
  }
  
  .hamburger.active .bar:nth-child(2) {
    opacity: 0;
  }
  
  .hamburger.active .bar:nth-child(1) {
    transform: translateY(8px) rotate(45deg);
  }
  
  .hamburger.active .bar:nth-child(3) {
    transform: translateY(-8px) rotate(-45deg);
  }
  
  .hero-container {
    grid-template-columns: 1fr;
    text-align: center;
    gap: var(--spacing-md);
  }
  
  .hero-title {
    font-size: 2.5rem;
  }
  
  .hero-buttons {
    justify-content: center;
  }
  
  .about-content {
    grid-template-columns: 1fr;
  }
  
  .contact-content {
    grid-template-columns: 1fr;
  }
  
  .skills-grid {
    grid-template-columns: 1fr;
  }
  
  .services-grid,
  .portfolio-grid {
    grid-template-columns: 1fr;
  }
  
  .footer-content {
    grid-template-columns: 1fr;
    text-align: center;
  }
  
  .newsletter-form {
    flex-direction: column;
  }
}

@media (max-width: 480px) {
  .hero-title {
    font-size: 2rem;
  }
  
  .section-title {
    font-size: 2rem;
  }
  
  .hero-buttons {
    flex-direction: column;
    align-items: center;
  }
  
  .btn {
    width: 100%;
    max-width: 300px;
  }
}

/* Print Styles */
@media print {
  .navbar,
  .back-to-top,
  .hero-buttons,
  .contact-form {
    display: none;
  }
  
  body {
    font-size: 12pt;
    line-height: 1.4;
  }
  
  .hero {
    min-height: auto;
    padding: 2rem 0;
  }
  
  section {
    padding: 1rem 0;
    break-inside: avoid;
  }
}`,
        js: `// Modern Web Solutions - Main JavaScript File
console.log('🚀 Modern Web Solutions - Loading...');

// Application State
const AppState = {
  theme: localStorage.getItem('theme') || 'light',
  currentSection: 'home',
  isMenuOpen: false,
  isLoading: false,
  stats: {
    projects: 150,
    satisfaction: 98,
    experience: 5,
    support: 24
  }
};

// DOM Elements
const DOM = {
  navbar: null,
  hamburger: null,
  navMenu: null,
  themeToggle: null,
  backToTop: null,
  contactForm: null,
  newsletterForm: null,
  portfolioGrid: null,
  filterButtons: null,
  statNumbers: null,
  init() {
    this.navbar = document.getElementById('navbar');
    this.hamburger = document.getElementById('hamburger');
    this.navMenu = document.querySelector('.nav-menu');
    this.themeToggle = document.getElementById('themeToggle');
    this.backToTop = document.getElementById('backToTop');
    this.contactForm = document.getElementById('contactForm');
    this.newsletterForm = document.getElementById('newsletterForm');
    this.portfolioGrid = document.getElementById('portfolioGrid');
    this.filterButtons = document.querySelectorAll('.filter-btn');
    this.statNumbers = document.querySelectorAll('.stat-number');
  }
};

// Utility Functions
const Utils = {
  // Debounce function for performance
  debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  },

  // Throttle function for scroll events
  throttle(func, limit) {
    let inThrottle;
    return function() {
      const args = arguments;
      const context = this;
      if (!inThrottle) {
        func.apply(context, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  },

  // Smooth scroll to element
  scrollToElement(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
      const offsetTop = element.offsetTop - 80; // Account for fixed navbar
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  },

  // Check if element is in viewport
  isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
      rect.top >= 0 &&
      rect.left >= 0 &&
      rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
      rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
  },

  // Generate random number between min and max
  randomBetween(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  },

  // Format number with commas
  formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  },

  // Validate email
  isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  // Show notification
  showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = \`notification notification-\${type}\`;
    notification.innerHTML = \`
      <div class="notification-content">
        <span class="notification-message">\${message}</span>
        <button class="notification-close">&times;</button>
      </div>
    \`;
    
    // Add styles
    notification.style.cssText = \`
      position: fixed;
      top: 20px;
      right: 20px;
      background: \${type === 'success' ? '#2ecc71' : type === 'error' ? '#e74c3c' : '#3498db'};
      color: white;
      padding: 1rem 1.5rem;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      z-index: 10000;
      transform: translateX(400px);
      transition: transform 0.3s ease;
      max-width: 300px;
    \`;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
      notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Close functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
      notification.style.transform = 'translateX(400px)';
      setTimeout(() => notification.remove(), 300);
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
      if (notification.parentNode) {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => notification.remove(), 300);
      }
    }, 5000);
  }
};

// Theme Management
const ThemeManager = {
  init() {
    this.setTheme(AppState.theme);
    this.updateThemeToggle();
  },

  setTheme(theme) {
    AppState.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    this.updateThemeToggle();
    console.log(\`🎨 Theme switched to \${theme} mode\`);
  },

  toggleTheme() {
    const newTheme = AppState.theme === 'light' ? 'dark' : 'light';
    this.setTheme(newTheme);
    
    // Add animation to theme toggle button
    if (DOM.themeToggle) {
      DOM.themeToggle.style.transform = 'rotate(360deg)';
      setTimeout(() => {
        DOM.themeToggle.style.transform = 'rotate(0deg)';
      }, 300);
    }
  },

  updateThemeToggle() {
    if (DOM.themeToggle) {
      const icon = DOM.themeToggle.querySelector('i');
      if (icon) {
        icon.className = AppState.theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
      }
    }
  }
};

// Navigation Management
const Navigation = {
  init() {
    this.setupEventListeners();
    this.handleScroll();
  },

  setupEventListeners() {
    // Hamburger menu toggle
    if (DOM.hamburger && DOM.navMenu) {
      DOM.hamburger.addEventListener('click', () => this.toggleMobileMenu());
    }

    // Navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', (e) => this.handleNavClick(e));
    });

    // Scroll event for navbar styling
    window.addEventListener('scroll', Utils.throttle(() => this.handleScroll(), 100));
  },

  toggleMobileMenu() {
    AppState.isMenuOpen = !AppState.isMenuOpen;
    
    if (DOM.hamburger && DOM.navMenu) {
      DOM.hamburger.classList.toggle('active');
      DOM.navMenu.classList.toggle('active');
    }
    
    // Prevent body scroll when menu is open
    document.body.style.overflow = AppState.isMenuOpen ? 'hidden' : '';
  },

  closeMobileMenu() {
    if (AppState.isMenuOpen) {
      AppState.isMenuOpen = false;
      DOM.hamburger?.classList.remove('active');
      DOM.navMenu?.classList.remove('active');
      document.body.style.overflow = '';
    }
  },

  handleNavClick(e) {
    const href = e.target.getAttribute('href');
    
    if (href && href.startsWith('#')) {
      e.preventDefault();
      const targetId = href.substring(1);
      Utils.scrollToElement(targetId);
      this.closeMobileMenu();
      this.setActiveLink(e.target);
    }
  },

  setActiveLink(activeLink) {
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.remove('active');
    });
    activeLink.classList.add('active');
  },

  handleScroll() {
    const scrollY = window.scrollY;
    
    // Add scrolled class to navbar
    if (DOM.navbar) {
      DOM.navbar.classList.toggle('scrolled', scrollY > 50);
    }
    
    // Show/hide back to top button
    if (DOM.backToTop) {
      DOM.backToTop.classList.toggle('visible', scrollY > 300);
    }
    
    // Update active navigation link based on scroll position
    this.updateActiveSection();
  },

  updateActiveSection() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 100;
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');
      
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        if (AppState.currentSection !== sectionId) {
          AppState.currentSection = sectionId;
          const activeLink = document.querySelector(\`.nav-link[href="#\${sectionId}"]\`);
          if (activeLink) {
            this.setActiveLink(activeLink);
          }
        }
      }
    });
  }
};

// Portfolio Management
const Portfolio = {
  init() {
    this.setupFilters();
    this.loadPortfolioItems();
  },

  setupFilters() {
    DOM.filterButtons?.forEach(button => {
      button.addEventListener('click', (e) => this.handleFilterClick(e));
    });
  },

  handleFilterClick(e) {
    const filter = e.target.getAttribute('data-filter');
    
    // Update active filter button
    DOM.filterButtons?.forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');
    
    // Filter portfolio items
    this.filterItems(filter);
  },

  filterItems(filter) {
    const items = document.querySelectorAll('.portfolio-item');
    
    items.forEach(item => {
      const category = item.getAttribute('data-category');
      const shouldShow = filter === 'all' || category === filter;
      
      if (shouldShow) {
        item.style.display = 'block';
        item.style.animation = 'fadeInUp 0.6s ease-out';
      } else {
        item.style.display = 'none';
      }
    });
  },

  loadPortfolioItems() {
    // Simulate loading portfolio items from API
    console.log('📁 Loading portfolio items...');
    
    // Add loading animation to portfolio items
    const items = document.querySelectorAll('.portfolio-item');
    items.forEach((item, index) => {
      item.style.opacity = '0';
      item.style.transform = 'translateY(30px)';
      
      setTimeout(() => {
        item.style.transition = 'all 0.6s ease-out';
        item.style.opacity = '1';
        item.style.transform = 'translateY(0)';
      }, index * 100);
    });
  }
};

// Statistics Animation
const StatsAnimation = {
  init() {
    this.setupIntersectionObserver();
  },

  setupIntersectionObserver() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.animateStats();
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      observer.observe(aboutSection);
    }
  },

  animateStats() {
    DOM.statNumbers?.forEach(stat => {
      const target = parseInt(stat.getAttribute('data-target'));
      const duration = 2000; // 2 seconds
      const increment = target / (duration / 16); // 60fps
      let current = 0;

      const updateStat = () => {
        current += increment;
        if (current < target) {
          stat.textContent = Math.floor(current);
          requestAnimationFrame(updateStat);
        } else {
          stat.textContent = target;
        }
      };

      updateStat();
    });
  }
};

// Form Management
const FormManager = {
  init() {
    this.setupContactForm();
    this.setupNewsletterForm();
  },

  setupContactForm() {
    if (DOM.contactForm) {
      DOM.contactForm.addEventListener('submit', (e) => this.handleContactSubmit(e));
      
      // Add real-time validation
      const inputs = DOM.contactForm.querySelectorAll('input, textarea');
      inputs.forEach(input => {
        input.addEventListener('blur', () => this.validateField(input));
        input.addEventListener('input', () => this.clearFieldError(input));
      });
    }
  },

  setupNewsletterForm() {
    if (DOM.newsletterForm) {
      DOM.newsletterForm.addEventListener('submit', (e) => this.handleNewsletterSubmit(e));
    }
  },

  async handleContactSubmit(e) {
    e.preventDefault();
    
    if (!this.validateContactForm()) {
      return;
    }
    
    const formData = new FormData(DOM.contactForm);
    const data = Object.fromEntries(formData);
    
    // Show loading state
    const submitBtn = DOM.contactForm.querySelector('button[type="submit"]');
    submitBtn.classList.add('loading');
    
    try {
      // Simulate API call
      await this.simulateFormSubmission(data);
      
      Utils.showNotification('Thank you! Your message has been sent successfully.', 'success');
      DOM.contactForm.reset();
      
      // Clear any validation states
      const inputs = DOM.contactForm.querySelectorAll('input, textarea');
      inputs.forEach(input => this.clearFieldError(input));
      
    } catch (error) {
      Utils.showNotification('Sorry, there was an error sending your message. Please try again.', 'error');
      console.error('Form submission error:', error);
    } finally {
      submitBtn.classList.remove('loading');
    }
  },

  async handleNewsletterSubmit(e) {
    e.preventDefault();
    
    const emailInput = DOM.newsletterForm.querySelector('input[type="email"]');
    const email = emailInput.value.trim();
    
    if (!Utils.isValidEmail(email)) {
      Utils.showNotification('Please enter a valid email address.', 'error');
      return;
    }
    
    try {
      await this.simulateFormSubmission({ email, type: 'newsletter' });
      Utils.showNotification('Successfully subscribed to our newsletter!', 'success');
      emailInput.value = '';
    } catch (error) {
      Utils.showNotification('Subscription failed. Please try again.', 'error');
    }
  },

  validateContactForm() {
    const requiredFields = DOM.contactForm.querySelectorAll('[required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
      if (!this.validateField(field)) {
        isValid = false;
      }
    });
    
    return isValid;
  },

  validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';
    
    // Clear previous errors
    this.clearFieldError(field);
    
    // Required field validation
    if (field.hasAttribute('required') && !value) {
      isValid = false;
      errorMessage = 'This field is required.';
    }
    // Email validation
    else if (field.type === 'email' && value && !Utils.isValidEmail(value)) {
      isValid = false;
      errorMessage = 'Please enter a valid email address.';
    }
    // Minimum length validation
    else if (field.hasAttribute('minlength')) {
      const minLength = parseInt(field.getAttribute('minlength'));
      if (value.length < minLength) {
        isValid = false;
        errorMessage = \`Minimum \${minLength} characters required.\`;
      }
    }
    
    if (!isValid) {
      this.showFieldError(field, errorMessage);
    }
    
    return isValid;
  },

  showFieldError(field, message) {
    field.classList.add('error');
    
    let errorElement = field.parentNode.querySelector('.field-error');
    if (!errorElement) {
      errorElement = document.createElement('div');
      errorElement.className = 'field-error';
      errorElement.style.cssText = \`
        color: #e74c3c;
        font-size: 0.875rem;
        margin-top: 0.25rem;
        display: block;
      \`;
      field.parentNode.appendChild(errorElement);
    }
    
    errorElement.textContent = message;
  },

  clearFieldError(field) {
    field.classList.remove('error');
    const errorElement = field.parentNode.querySelector('.field-error');
    if (errorElement) {
      errorElement.remove();
    }
  },

  simulateFormSubmission(data) {
    return new Promise((resolve, reject) => {
      // Simulate network delay
      setTimeout(() => {
        // Simulate 95% success rate
        if (Math.random() > 0.05) {
          console.log('📧 Form submitted:', data);
          resolve(data);
        } else {
          reject(new Error('Network error'));
        }
      }, Utils.randomBetween(1000, 3000));
    });
  }
};

// Scroll Animations
const ScrollAnimations = {
  init() {
    this.setupIntersectionObserver();
  },

  setupIntersectionObserver() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate');
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    // Observe elements with data-aos attribute
    document.querySelectorAll('[data-aos]').forEach(el => {
      observer.observe(el);
    });
  }
};

// Performance Monitoring
const Performance = {
  init() {
    this.measureLoadTime();
    this.setupPerformanceObserver();
  },

  measureLoadTime() {
    window.addEventListener('load', () => {
      const loadTime = performance.now();
      console.log(\`⚡ Page loaded in \${Math.round(loadTime)}ms\`);
      
      // Log navigation timing
      if (performance.getEntriesByType) {
        const navTiming = performance.getEntriesByType('navigation')[0];
        if (navTiming) {
          console.log('📊 Navigation Timing:', {
            'DNS Lookup': Math.round(navTiming.domainLookupEnd - navTiming.domainLookupStart),
            'TCP Connection': Math.round(navTiming.connectEnd - navTiming.connectStart),
            'Server Response': Math.round(navTiming.responseEnd - navTiming.requestStart),
            'DOM Processing': Math.round(navTiming.domContentLoadedEventEnd - navTiming.responseEnd),
            'Total Load Time': Math.round(navTiming.loadEventEnd - navTiming.navigationStart)
          });
        }
      }
    });
  },

  setupPerformanceObserver() {
    if ('PerformanceObserver' in window) {
      // Observe Largest Contentful Paint
      const lcpObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const lastEntry = entries[entries.length - 1];
        console.log(\`🎯 Largest Contentful Paint: \${Math.round(lastEntry.startTime)}ms\`);
      });
      
      try {
        lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });
      } catch (e) {
        console.log('LCP observer not supported');
      }
    }
  }
};

// Error Handling
const ErrorHandler = {
  init() {
    window.addEventListener('error', (e) => this.handleError(e));
    window.addEventListener('unhandledrejection', (e) => this.handlePromiseRejection(e));
  },

  handleError(e) {
    console.error('JavaScript Error:', {
      message: e.message,
      filename: e.filename,
      lineno: e.lineno,
      colno: e.colno,
      error: e.error
    });
    
    // Don't show error notifications in production
    if (window.location.hostname === 'localhost') {
      Utils.showNotification('A JavaScript error occurred. Check the console for details.', 'error');
    }
  },

  handlePromiseRejection(e) {
    console.error('Unhandled Promise Rejection:', e.reason);
    e.preventDefault(); // Prevent default browser behavior
  }
};

// Main Application
class ModernWebApp {
  constructor() {
    this.init();
  }

  async init() {
    console.log('🚀 Initializing Modern Web Solutions...');
    
    try {
      // Initialize DOM references
      DOM.init();
      
      // Initialize all modules
      ThemeManager.init();
      Navigation.init();
      Portfolio.init();
      StatsAnimation.init();
      FormManager.init();
      ScrollAnimations.init();
      Performance.init();
      ErrorHandler.init();
      
      // Setup global event listeners
      this.setupGlobalEventListeners();
      
      // Initialize typing animation
      this.initTypingAnimation();
      
      console.log('✅ Application initialized successfully!');
      
    } catch (error) {
      console.error('❌ Application initialization failed:', error);
    }
  }

  setupGlobalEventListeners() {
    // Theme toggle
    DOM.themeToggle?.addEventListener('click', () => ThemeManager.toggleTheme());
    
    // Back to top button
    DOM.backToTop?.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
      if (AppState.isMenuOpen && !e.target.closest('.nav-menu') && !e.target.closest('.hamburger')) {
        Navigation.closeMobileMenu();
      }
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && AppState.isMenuOpen) {
        Navigation.closeMobileMenu();
      }
    });
    
    // Prevent right-click context menu (optional)
    // document.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  initTypingAnimation() {
    const typingElement = document.querySelector('.typing-animation');
    if (!typingElement) return;
    
    const text = typingElement.textContent;
    const speed = 100; // milliseconds per character
    
    typingElement.textContent = '';
    
    let i = 0;
    const typeWriter = () => {
      if (i < text.length) {
        typingElement.textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, speed);
      }
    };
    
    // Start typing animation after a short delay
    setTimeout(typeWriter, 1000);
  }
}

// Initialize application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  new ModernWebApp();
});

// Service Worker Registration (for PWA functionality)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then(registration => {
        console.log('🔧 Service Worker registered:', registration);
      })
      .catch(error => {
        console.log('❌ Service Worker registration failed:', error);
      });
  });
}

// Export for testing purposes
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { Utils, ThemeManager, Navigation, Portfolio, FormManager };
}`
      },
      hints: [
        "Plan your project structure before coding",
        "Use semantic HTML and modern CSS features",
        "Implement responsive design from the start",
        "Test on multiple devices and browsers",
        "Optimize images and assets for web"
      ],
      challenges: [
        "Add a blog section with dynamic content",
        "Implement a shopping cart system",
        "Add user authentication and profiles",
        "Create an admin dashboard"
      ]
    },
    homework: {
      description: "Create and deploy a complete portfolio website showcasing all skills learned throughout the bootcamp.",
      tasks: [
        {
          title: "Design and Plan",
          description: "Create a comprehensive plan for your portfolio website.",
          requirements: [
            "Wireframes for all pages",
            "Color scheme and typography choices",
            "Content strategy and copywriting",
            "Technical architecture planning"
          ]
        },
        {
          title: "Build the Website",
          description: "Implement your portfolio using HTML, CSS, and JavaScript.",
          requirements: [
            "Responsive design that works on all devices",
            "Interactive features using JavaScript",
            "Optimized performance and accessibility",
            "Clean, maintainable code structure"
          ]
        },
        {
          title: "Deploy and Test",
          description: "Deploy your website and ensure it works perfectly.",
          requirements: [
            "Deploy to GitHub Pages or Netlify",
            "Test across different browsers and devices",
            "Optimize for search engines (SEO)",
            "Set up analytics and monitoring"
          ]
        }
      ],
      rubric: {
        "Design & UX (25%)": "Visual design, user experience, and responsive layout",
        "Technical Implementation (30%)": "Code quality, functionality, and performance",
        "Content & Accessibility (20%)": "Content quality, SEO, and accessibility features",
        "Deployment & Testing (25%)": "Successful deployment, cross-browser compatibility, and testing"
      },
      hints: [
        "Start with mobile-first design approach",
        "Use version control (Git) throughout development",
        "Test your website on real devices, not just browser dev tools",
        "Get feedback from others before final deployment"
      ]
    },
    quiz: {
      questions: [
        {
          question: "What's the most important factor in web project planning?",
          options: [
            "Choosing the right color scheme",
            "Understanding user needs and project goals",
            "Selecting the latest JavaScript framework",
            "Having the most animations"
          ],
          correct: "Understanding user needs and project goals",
          explanation: "Successful web projects start with understanding user needs and clearly defined goals. Technical choices and design decisions should support these objectives."
        },
        {
          question: "Why is responsive design crucial for modern websites?",
          options: [
            "It makes websites load faster",
            "It improves SEO rankings automatically",
            "Users access websites from various devices with different screen sizes",
            "It's required by web standards"
          ],
          correct: "Users access websites from various devices with different screen sizes",
          explanation: "With mobile traffic exceeding desktop traffic, responsive design ensures your website works well on smartphones, tablets, laptops, and desktops."
        },
        {
          question: "What should you test before deploying a website?",
          options: [
            "Only the homepage functionality",
            "Cross-browser compatibility, mobile responsiveness, and all interactive features",
            "Just the contact form",
            "Only the visual design"
          ],
          correct: "Cross-browser compatibility, mobile responsiveness, and all interactive features",
          explanation: "Comprehensive testing includes functionality across different browsers, devices, screen sizes, and all interactive elements to ensure a consistent user experience."
        },
        {
          question: "What's the benefit of using version control (Git) in web development?",
          options: [
            "It makes websites load faster",
            "It automatically fixes bugs",
            "It tracks changes and enables collaboration",
            "It improves SEO rankings"
          ],
          correct: "It tracks changes and enables collaboration",
          explanation: "Version control systems like Git track code changes over time, enable collaboration with other developers, and provide backup and rollback capabilities."
        }
      ]
    },
    flowchart: `
graph TD
    A[Project Planning] --> B[Design & Wireframes]
    B --> C[Set Up Development Environment]
    C --> D[HTML Structure]
    D --> E[CSS Styling]
    E --> F[JavaScript Functionality]
    F --> G[Content Integration]
    G --> H[Responsive Testing]
    H --> I{All Tests Pass?}
    I -->|No| J[Fix Issues]
    J --> H
    I -->|Yes| K[Performance Optimization]
    K --> L[SEO Optimization]
    L --> M[Final Testing]
    M --> N[Deploy to Production]
    N --> O[Monitor & Maintain]
    
    style A fill:#e1f5fe
    style N fill:#c8e6c9
    style O fill:#fff3e0
`,
    teacherNotes: {
      demoSteps: [
        "Show project planning process with real examples",
        "Demonstrate responsive design testing tools",
        "Walk through deployment process step-by-step",
        "Show performance testing and optimization techniques",
        "Demonstrate debugging techniques and browser dev tools",
        "Present final projects and conduct code reviews"
      ],
      commonPitfalls: [
        "Not planning the project structure beforehand",
        "Forgetting to test on real devices",
        "Not optimizing images and assets",
        "Ignoring accessibility requirements",
        "Not testing across different browsers",
        "Poor code organization and documentation"
      ],
      timing: "45 minutes project planning, 90 minutes implementation, 45 minutes testing and deployment",
      extensions: [
        "Advanced deployment strategies (CI/CD)",
        "Performance monitoring and analytics",
        "Advanced SEO techniques",
        "Progressive Web App (PWA) features",
        "Advanced JavaScript patterns and frameworks"
      ]
    }
  }
];

// Fixed: Removed orphaned flowchart and teacherNotes that were causing syntax error
// All orphaned code has been properly removed
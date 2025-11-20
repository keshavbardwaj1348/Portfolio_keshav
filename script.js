// Resume Data - Replace with actual resume details
const resumeData = {
    name: "Keshav Bhardwaj",
    title: "Full Stack Developer & Creative Coder",
    email: "keshav.bhardwaj@example.com",
    phone: "+91 98765 43210",
    location: "Mumbai, India",
    about: "I'm a passionate full-stack developer with expertise in modern web technologies. I love creating beautiful, functional, and user-friendly applications. With a strong foundation in both frontend and backend development, I bring ideas to life through clean code and innovative solutions.",
    stats: {
        projects: 25,
        experience: 3,
        clients: 15
    },
    skills: [
        { name: "HTML/CSS", level: "Expert", icon: "🎨" },
        { name: "JavaScript", level: "Expert", icon: "⚡" },
        { name: "React", level: "Advanced", icon: "⚛️" },
        { name: "Node.js", level: "Advanced", icon: "🟢" },
        { name: "Python", level: "Intermediate", icon: "🐍" },
        { name: "MongoDB", level: "Intermediate", icon: "🍃" },
        { name: "Git/GitHub", level: "Advanced", icon: "📦" },
        { name: "UI/UX Design", level: "Intermediate", icon: "✨" }
    ],
    projects: [
        {
            title: "E-Commerce Platform",
            description: "A full-stack e-commerce solution with payment integration, user authentication, and admin dashboard.",
            tech: ["React", "Node.js", "MongoDB", "Stripe"],
            link: "#",
            image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=200&fit=crop"
        },
        {
            title: "Task Management App",
            description: "A collaborative task management application with real-time updates and team collaboration features.",
            tech: ["React", "Firebase", "Material-UI"],
            link: "#",
            image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=200&fit=crop"
        },
        {
            title: "Portfolio Website",
            description: "A responsive portfolio website showcasing projects and skills with modern design and animations.",
            tech: ["HTML", "CSS", "JavaScript"],
            link: "#",
            image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=400&h=200&fit=crop"
        },
        {
            title: "Weather Dashboard",
            description: "A weather application with location-based forecasts and interactive charts using weather APIs.",
            tech: ["JavaScript", "API Integration", "Chart.js"],
            link: "#",
            image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=400&h=200&fit=crop"
        },
        {
            title: "Blog Platform",
            description: "A content management system for blogging with rich text editor and comment system.",
            tech: ["React", "Node.js", "PostgreSQL"],
            link: "#",
            image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=400&h=200&fit=crop"
        },
        {
            title: "Social Media Dashboard",
            description: "Analytics dashboard for social media metrics with data visualization and reporting.",
            tech: ["React", "D3.js", "Express"],
            link: "#",
            image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=200&fit=crop"
        }
    ],
    experience: [
        {
            title: "Senior Full Stack Developer",
            company: "Tech Solutions Inc.",
            date: "2022 - Present",
            description: "Leading development of web applications using React and Node.js. Collaborating with cross-functional teams to deliver high-quality software solutions. Mentoring junior developers and implementing best practices."
        },
        {
            title: "Full Stack Developer",
            company: "Digital Innovations",
            date: "2020 - 2022",
            description: "Developed and maintained multiple client projects. Worked with modern JavaScript frameworks and RESTful APIs. Participated in code reviews and agile development processes."
        },
        {
            title: "Frontend Developer",
            company: "Web Creations",
            date: "2019 - 2020",
            description: "Created responsive web interfaces using HTML, CSS, and JavaScript. Collaborated with designers to implement pixel-perfect designs. Optimized websites for performance and SEO."
        }
    ],
    social: {
        github: "https://github.com/keshavbhardwaj",
        linkedin: "https://linkedin.com/in/keshavbhardwaj",
        twitter: "https://twitter.com/keshavbhardwaj"
    }
};

// DOM Elements
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const contactBtn = document.getElementById('contactBtn');
const projectsBtn = document.getElementById('projectsBtn');
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');
const themeToggle = document.getElementById('themeToggle');

// Theme Management
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    loadResumeData();
    setupEventListeners();
    animateStats();
});

// Load resume data into the page
function loadResumeData() {
    // Update about section
    document.getElementById('aboutText').textContent = resumeData.about;
    
    // Update contact information
    document.getElementById('contactEmail').textContent = resumeData.email;
    document.getElementById('contactPhone').textContent = resumeData.phone;
    document.getElementById('contactLocation').textContent = resumeData.location;
    
    // Update social links
    document.getElementById('githubLink').href = resumeData.social.github;
    document.getElementById('linkedinLink').href = resumeData.social.linkedin;
    document.getElementById('twitterLink').href = resumeData.social.twitter;
    
    // Load skills
    loadSkills();
    
    // Load projects
    loadProjects();
    
    // Load experience
    loadExperience();
}

// Load skills dynamically
function loadSkills() {
    const skillsGrid = document.getElementById('skillsGrid');
    skillsGrid.innerHTML = '';
    
    resumeData.skills.forEach(skill => {
        const skillCard = document.createElement('div');
        skillCard.className = 'skill-card fade-in';
        skillCard.innerHTML = `
            <div class="skill-icon">${skill.icon}</div>
            <div class="skill-name">${skill.name}</div>
            <div class="skill-level">${skill.level}</div>
        `;
        skillsGrid.appendChild(skillCard);
    });
}

// Load projects dynamically
function loadProjects() {
    const projectsGrid = document.getElementById('projectsGrid');
    projectsGrid.innerHTML = '';
    
    resumeData.projects.forEach((project, index) => {
        const projectCard = document.createElement('div');
        projectCard.className = 'project-card fade-in';
        projectCard.style.animationDelay = `${index * 0.1}s`;
        projectCard.innerHTML = `
            <div class="project-image">
                <img src="${project.image}" alt="${project.title}" loading="lazy">
            </div>
            <div class="project-content">
                <h3 class="project-title">${project.title}</h3>
                <p class="project-description">${project.description}</p>
                <div class="project-tech">
                    ${project.tech.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                </div>
                <a href="${project.link}" class="project-link">View Project →</a>
            </div>
        `;
        projectsGrid.appendChild(projectCard);
    });
}

// Load experience dynamically
function loadExperience() {
    const timeline = document.getElementById('timeline');
    timeline.innerHTML = '';
    
    resumeData.experience.forEach((exp, index) => {
        const expItem = document.createElement('div');
        expItem.className = 'experience-item fade-in';
        expItem.style.animationDelay = `${index * 0.1}s`;
        expItem.innerHTML = `
            <h3 class="experience-title">${exp.title}</h3>
            <div class="experience-company">${exp.company}</div>
            <div class="experience-date">${exp.date}</div>
            <p class="experience-description">${exp.description}</p>
        `;
        timeline.appendChild(expItem);
    });
}

// Setup event listeners
function setupEventListeners() {
    // Theme toggle
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
    
    // Mobile menu toggle
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });
    }
    
    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            menuToggle.classList.remove('active');
        });
    });
    
    // Smooth scroll for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    
    // Button click events
    if (contactBtn) {
        contactBtn.addEventListener('click', () => {
            document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
        });
    }
    
    if (projectsBtn) {
        projectsBtn.addEventListener('click', () => {
            document.querySelector('#projects').scrollIntoView({ behavior: 'smooth' });
        });
    }
    
    // Contact form submission
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
    }
    
    // Navbar scroll effect
    window.addEventListener('scroll', handleNavbarScroll);
    
    // Intersection Observer for animations
    setupIntersectionObserver();
}

// Handle form submission
function handleFormSubmit(e) {
    e.preventDefault();
    
    const name = document.getElementById('formName').value;
    const email = document.getElementById('formEmail').value;
    const message = document.getElementById('formMessage').value;
    
    // Simulate form submission
    formMessage.className = 'form-message success';
    formMessage.textContent = `Thank you, ${name}! Your message has been sent successfully.`;
    
    // Reset form
    contactForm.reset();
    
    // Hide message after 5 seconds
    setTimeout(() => {
        formMessage.className = 'form-message';
        formMessage.textContent = '';
    }, 5000);
    
    // In a real application, you would send this data to a server
    console.log('Form submitted:', { name, email, message });
}

// Animate stats counter
function animateStats() {
    const projectsCount = document.getElementById('projectsCount');
    const experienceYears = document.getElementById('experienceYears');
    const clientsCount = document.getElementById('clientsCount');
    
    animateCounter(projectsCount, resumeData.stats.projects);
    animateCounter(experienceYears, resumeData.stats.experience);
    animateCounter(clientsCount, resumeData.stats.clients);
}

function animateCounter(element, target) {
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 30);
}

// Navbar scroll effect
function handleNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.2)';
    } else {
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
    }
}

// Intersection Observer for scroll animations
function setupIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all sections
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
}

// Add click event to project cards
document.addEventListener('click', (e) => {
    if (e.target.closest('.project-card')) {
        const card = e.target.closest('.project-card');
        card.style.transform = 'scale(0.98)';
        setTimeout(() => {
            card.style.transform = '';
        }, 200);
    }
});

// Add hover effect to skill cards
document.querySelectorAll('.skill-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

console.log('Portfolio website loaded successfully!');


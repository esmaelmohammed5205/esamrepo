// Theme Management
class ThemeManager {
  constructor() {
    this.theme = localStorage.getItem("theme") || "light";
    this.init();
  }

  init() {
    this.setTheme(this.theme);
    this.bindEvents();
  }

  setTheme(theme) {
    this.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }

  toggleTheme() {
    const newTheme = this.theme === "light" ? "dark" : "light";
    this.setTheme(newTheme);
  }

  bindEvents() {
    const themeToggle = document.getElementById("theme-toggle");
    if (themeToggle) {
      themeToggle.addEventListener("click", () => this.toggleTheme());
    }
  }
}

// Navigation Management
class NavigationManager {
  constructor() {
    this.navbar = document.getElementById("navbar");
    this.hamburger = document.getElementById("hamburger");
    this.navMenu = document.getElementById("nav-menu");
    this.navLinks = document.querySelectorAll(".nav-link");
    this.init();
  }

  init() {
    this.bindEvents();
    this.handleScroll();
    this.setActiveNavLink();
  }

  setActiveNavLink() {
    const currentPage =
      window.location.pathname.split("/").pop() || "index.html";
    this.navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      if (
        href === currentPage ||
        (currentPage === "" && href === "index.html")
      ) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });
  }

  bindEvents() {
    // Hamburger menu toggle
    if (this.hamburger) {
      this.hamburger.addEventListener("click", () => this.toggleMobileMenu());
    }

    // Close mobile menu when clicking nav links
    this.navLinks.forEach((link) => {
      link.addEventListener("click", () => this.closeMobileMenu());
    });

    // Handle scroll for navbar styling
    window.addEventListener("scroll", () => this.handleScroll());
  }

  toggleMobileMenu() {
    this.hamburger.classList.toggle("active");
    this.navMenu.classList.toggle("active");
  }

  closeMobileMenu() {
    this.hamburger.classList.remove("active");
    this.navMenu.classList.remove("active");
  }

  handleScroll() {
    if (window.scrollY > 100) {
      this.navbar.style.backgroundColor = "var(--bg-primary)";
      this.navbar.style.boxShadow = "var(--shadow)";
    } else {
      this.navbar.style.backgroundColor = "var(--bg-primary)";
      this.navbar.style.boxShadow = "none";
    }
  }
}

// Typing Animation
class TypingAnimation {
  constructor(element, texts, speed = 100) {
    this.element = element;
    this.texts = texts;
    this.speed = speed;
    this.textIndex = 0;
    this.charIndex = 0;
    this.isDeleting = false;
    this.init();
  }

  init() {
    this.type();
  }

  type() {
    const currentText = this.texts[this.textIndex];

    if (this.isDeleting) {
      this.element.textContent = currentText.substring(0, this.charIndex - 1);
      this.charIndex--;
    } else {
      this.element.textContent = currentText.substring(0, this.charIndex + 1);
      this.charIndex++;
    }

    let typeSpeed = this.speed;

    if (this.isDeleting) {
      typeSpeed /= 2;
    }

    if (!this.isDeleting && this.charIndex === currentText.length) {
      typeSpeed = 2000; // Pause at end
      this.isDeleting = true;
    } else if (this.isDeleting && this.charIndex === 0) {
      this.isDeleting = false;
      this.textIndex = (this.textIndex + 1) % this.texts.length;
      typeSpeed = 500; // Pause before next text
    }

    setTimeout(() => this.type(), typeSpeed);
  }
}

// Skills Animation
class SkillsAnimation {
  constructor() {
    this.skillBars = document.querySelectorAll(".skill-progress");
    this.init();
  }

  init() {
    this.observeSkills();
  }

  observeSkills() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.animateSkillBar(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    this.skillBars.forEach((bar) => {
      observer.observe(bar);
    });
  }

  animateSkillBar(bar) {
    const width = bar.getAttribute("data-width");
    setTimeout(() => {
      bar.style.width = width + "%";
    }, 200);
  }
}

// Scroll Animations
class ScrollAnimations {
  constructor() {
    this.elements = document.querySelectorAll("section");
    this.init();
  }

  init() {
    this.observeElements();
  }

  observeElements() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("fade-in-up");
          }
        });
      },
      { threshold: 0.1 }
    );

    this.elements.forEach((element) => {
      observer.observe(element);
    });
  }
}

// Contact Form Handler
class ContactForm {
  constructor() {
    this.form = document.getElementById("contact-form");
    this.init();
  }

  init() {
    if (this.form) {
      this.form.addEventListener("submit", (e) => this.handleSubmit(e));
    }
  }

  handleSubmit(e) {
    e.preventDefault();

    const formData = new FormData(this.form);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      subject: formData.get("subject"),
      message: formData.get("message"),
    };

    // Simulate form submission
    this.showMessage(
      "Thank you for your message! I'll get back to you soon.",
      "success"
    );
    this.form.reset();
  }

  showMessage(message, type) {
    const messageDiv = document.createElement("div");
    messageDiv.className = `form-message ${type}`;
    messageDiv.textContent = message;

    // Add styles for the message
    messageDiv.style.cssText = `
            padding: 1rem;
            margin-top: 1rem;
            border-radius: var(--border-radius);
            background-color: ${type === "success" ? "#10b981" : "#ef4444"};
            color: white;
            font-weight: 500;
        `;

    this.form.appendChild(messageDiv);

    // Remove message after 5 seconds
    setTimeout(() => {
      messageDiv.remove();
    }, 5000);
  }
}

// Music Management
class MusicManager {
  constructor() {
    this.audio = document.getElementById("background-music");
    this.musicToggle = document.getElementById("music-toggle");
    this.isPlaying = localStorage.getItem("musicPlaying") === "true";
    this.init();
  }

  init() {
    if (this.audio) {
      this.audio.volume = 0.3; // Set volume to 30%
      this.bindEvents();
      this.updateUI();

      // Auto-play if user previously had music on
      if (this.isPlaying) {
        this.playMusic();
      }
    }
  }

  bindEvents() {
    if (this.musicToggle) {
      this.musicToggle.addEventListener("click", () => this.toggleMusic());
    }

    // Handle audio events
    if (this.audio) {
      this.audio.addEventListener("canplaythrough", () => {
        if (this.isPlaying) {
          this.playMusic();
        }
      });
    }
  }

  toggleMusic() {
    if (this.isPlaying) {
      this.pauseMusic();
    } else {
      this.playMusic();
    }
  }

  playMusic() {
    if (this.audio) {
      this.audio.play().catch((e) => {
        console.log("Audio play failed:", e);
      });
      this.isPlaying = true;
      localStorage.setItem("musicPlaying", "true");
      this.updateUI();
    }
  }

  pauseMusic() {
    if (this.audio) {
      this.audio.pause();
      this.isPlaying = false;
      localStorage.setItem("musicPlaying", "false");
      this.updateUI();
    }
  }

  updateUI() {
    if (this.musicToggle) {
      if (this.isPlaying) {
        this.musicToggle.classList.remove("muted");
      } else {
        this.musicToggle.classList.add("muted");
      }
    }
  }
}

// Initialize everything when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  new MusicManager();

  // Initialize theme management
  new ThemeManager();

  // Initialize navigation
  new NavigationManager();

  // Initialize typing animation
  const typingElement = document.getElementById("typing-text");
  if (typingElement) {
    new TypingAnimation(typingElement, [
      "Full Stack Developer",
      "React Specialist",
      "UI/UX Enthusiast",
      "Problem Solver",
      "አኑዋር ሙሀመድ",
    ]);
  }

  // Initialize skills animation
  new SkillsAnimation();

  // Initialize scroll animations
  new ScrollAnimations();

  // Initialize contact form
  new ContactForm();
});

// Only add smooth scrolling for same-page anchors if they exist
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

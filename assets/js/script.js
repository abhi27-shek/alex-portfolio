
    // ====================================
    // TYPING EFFECT
    // ====================================
    const phrases = [
      'Full Stack Developer',
      'React Architect',
      'Node.js Engineer',
      'Cloud Solutions Expert',
      'UI/UX Enthusiast',
    ];

    let phraseIndex = 0;
    let charIndex = 0;
    let deleting = false;
    const typingEl = document.getElementById('typingText');

    function typeEffect() {
      const current = phrases[phraseIndex];

      if (!deleting) {
        typingEl.textContent = current.substring(0, charIndex + 1);
        charIndex++;
        if (charIndex === current.length) {
          deleting = true;
          setTimeout(typeEffect, 2000);
          return;
        }
      } else {
        typingEl.textContent = current.substring(0, charIndex - 1);
        charIndex--;
        if (charIndex === 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
        }
      }

      setTimeout(typeEffect, deleting ? 60 : 100);
    }

    typeEffect();

    // ====================================
    // NAVBAR
    // ====================================
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-links a');
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }

      // Active nav link
      let current = '';
      sections.forEach(sec => {
        const top = sec.offsetTop - 120;
        if (window.scrollY >= top) current = sec.getAttribute('id');
      });
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) link.classList.add('active');
      });

      // Scroll progress
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const pct = (window.scrollY / total) * 100;
      document.getElementById('scrollProgress').style.width = pct + '%';

      // Back to top
      const btt = document.getElementById('backToTop');
      if (window.scrollY > 400) btt.classList.add('visible');
      else btt.classList.remove('visible');
    });

    function scrollToTop() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // ====================================
    // MOBILE MENU
    // ====================================
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');

    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      mobileMenu.classList.toggle('open');
    });

    function closeMobile() {
      hamburger.classList.remove('active');
      mobileMenu.classList.remove('open');
    }

    // ====================================
    // SCROLL REVEAL
    // ====================================
    const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

    revealEls.forEach(el => revealObserver.observe(el));

    // ====================================
    // SKILL BARS
    // ====================================
    const skillBars = document.querySelectorAll('.skill-bar-fill');
    const skillObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const bar = entry.target;
          const width = bar.getAttribute('data-width');
          setTimeout(() => { bar.style.width = width + '%'; }, 200);
          skillObserver.unobserve(bar);
        }
      });
    }, { threshold: 0.3 });

    skillBars.forEach(bar => skillObserver.observe(bar));

    // ====================================
    // PROJECT FILTER
    // ====================================
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.getAttribute('data-filter');

        projectCards.forEach(card => {
          if (filter === 'all' || card.getAttribute('data-category') === filter) {
            card.style.opacity = '1';
            card.style.transform = '';
            card.style.pointerEvents = '';
          } else {
            card.style.opacity = '0.15';
            card.style.transform = 'scale(0.97)';
            card.style.pointerEvents = 'none';
          }
        });
      });
    });

    // ====================================
    // PROJECT MODAL DATA
    // ====================================
    const projects = [
      {
        emoji: '🏪',
        bg: 'linear-gradient(135deg, #0d1117, #161b22)',
        title: 'ShopNova E-Commerce Platform',
        subtitle: 'Multi-vendor marketplace · 2023',
        desc: 'ShopNova is a full-featured multi-vendor e-commerce platform handling 10,000+ daily transactions. Built with scalability and performance at its core, it features real-time inventory sync, a smart recommendation engine, and a comprehensive seller analytics dashboard.',
        tech: ['Next.js 14', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'Stripe', 'AWS S3', 'Elasticsearch'],
        features: [
          'Real-time inventory synchronization across all vendor stores',
          'Stripe-powered checkout with multi-currency support and SCA compliance',
          'AI-driven product recommendation engine (CTR improved 34%)',
          'Seller analytics dashboard with revenue forecasting',
          'Automated order fulfillment and shipping label generation',
        ]
      },
      {
        emoji: '🤖',
        bg: 'linear-gradient(135deg, #0f0c29, #302b63)',
        title: 'AI Content Studio',
        subtitle: 'SaaS content platform · 2023',
        desc: 'An enterprise-grade AI writing platform built for marketing teams. Users train custom brand voice models on their existing content, then generate on-brand copy at scale. Supports team collaboration, approval workflows, and a rich editor with AI suggestions.',
        tech: ['React', 'Python', 'FastAPI', 'OpenAI GPT-4', 'Redis', 'MongoDB', 'AWS Lambda', 'WebSockets'],
        features: [
          'Custom brand voice model training from existing content',
          'Real-time collaborative editing with operational transforms',
          'Multi-format output: blog posts, ad copy, emails, social media',
          'Content approval and version history workflow',
          'Usage analytics and content performance tracking',
        ]
      },
      {
        emoji: '📊',
        bg: 'linear-gradient(135deg, #0a0a0a, #1a1a2e)',
        title: 'FinTrack Analytics Dashboard',
        subtitle: 'Financial SaaS · 2022',
        desc: 'A high-performance financial analytics dashboard delivering real-time market data, portfolio insights, and risk analysis for institutional and retail investors. Features interactive D3.js visualizations and a customizable widget system.',
        tech: ['React', 'TypeScript', 'D3.js', 'TailwindCSS', 'WebSockets', 'REST APIs', 'Recharts', 'Framer Motion'],
        features: [
          'Real-time market data streaming via WebSockets (sub-200ms latency)',
          'Interactive 10+ chart types built with custom D3.js components',
          'Portfolio P&L analysis with Monte Carlo risk simulation',
          'Drag-and-drop customizable widget dashboard layout',
          'CSV/PDF export and scheduled email reporting',
        ]
      },
      {
        emoji: '⚡',
        bg: 'linear-gradient(135deg, #0d2137, #1a3a5c)',
        title: 'SwiftAPI Gateway',
        subtitle: 'Backend infrastructure · 2022',
        desc: 'A production-grade API gateway handling 50M+ requests/month for a microservices ecosystem. Provides centralized auth, intelligent rate limiting, request transformation, and real-time service health monitoring via an admin dashboard.',
        tech: ['Node.js', 'TypeScript', 'Docker', 'Kubernetes', 'Redis', 'Nginx', 'Prometheus', 'Grafana'],
        features: [
          'Intelligent rate limiting with per-user, per-IP, and per-endpoint rules',
          'JWT/OAuth2 authentication with automatic token refresh',
          'Request/response transformation and schema validation',
          'Circuit breaker pattern for downstream service protection',
          'Real-time monitoring dashboard with Grafana integration',
        ]
      },
      {
        emoji: '🎓',
        bg: 'linear-gradient(135deg, #1a0533, #2d0f45)',
        title: 'EduFlow Learning Management System',
        subtitle: 'EdTech platform · 2021',
        desc: 'A full-featured LMS serving 50,000+ learners across 500+ courses. Features adaptive learning paths, live streaming classes, peer assessment, gamification, and an instructor marketplace with revenue sharing.',
        tech: ['Vue.js 3', 'Laravel', 'MySQL', 'AWS S3', 'CloudFront', 'Redis', 'FFmpeg', 'Stripe Connect'],
        features: [
          'Adaptive learning paths with ML-powered content recommendations',
          'Live class streaming with Q&A, polls, and breakout rooms',
          'Peer assessment and discussion forums',
          'Gamification: badges, leaderboards, and learning streaks',
          'Automated certificate generation and LinkedIn integration',
        ]
      },
      {
        emoji: '🏥',
        bg: 'linear-gradient(135deg, #0f1923, #1c3040)',
        title: 'MediCare Patient Portal',
        subtitle: 'HealthTech platform · 2023',
        desc: 'A HIPAA-compliant patient portal enabling seamless healthcare management. Patients can book appointments, consult with doctors via video, manage prescriptions, and access their complete health records — all in one secure platform.',
        tech: ['Next.js 14', 'TypeScript', 'GraphQL', 'Prisma', 'PostgreSQL', 'WebRTC', 'AWS', 'FHIR API'],
        features: [
          'HIPAA-compliant end-to-end encrypted patient data storage',
          'WebRTC-powered video consultation with screen sharing',
          'Smart appointment scheduling with automated reminders',
          'FHIR-compatible health record integration with major EHR systems',
          'Prescription management with pharmacy partnership API',
        ]
      }
    ];

    function openModal(idx) {
      const p = projects[idx];
      const backdrop = document.getElementById('modalBackdrop');

      document.getElementById('modalPreview').style.background = p.bg;
      document.getElementById('modalPreview').innerHTML = `<span style="font-size:4rem">${p.emoji}</span>`;
      document.getElementById('modalTitle').textContent = p.title;
      document.getElementById('modalSubtitle').textContent = p.subtitle;
      document.getElementById('modalDesc').textContent = p.desc;

      const techEl = document.getElementById('modalTech');
      techEl.innerHTML = p.tech.map(t => `<span class="modal-tech-tag">${t}</span>`).join('');

      const featEl = document.getElementById('modalFeatures');
      featEl.innerHTML = p.features.map(f => `<li>${f}</li>`).join('');

      backdrop.classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    function closeModal(e) {
      if (!e || e.target === document.getElementById('modalBackdrop') || e.type !== 'click' || !e.target.closest('.modal')) {
        document.getElementById('modalBackdrop').classList.remove('open');
        document.body.style.overflow = '';
      }
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
    });

    // ====================================
    // CONTACT FORM
    // ====================================
    function handleSubmit() {
      const form = document.getElementById('contactForm');
      const success = document.getElementById('formSuccess');

      form.style.opacity = '0';
      form.style.transform = 'scale(0.97)';
      form.style.transition = 'all 0.3s ease';

      setTimeout(() => {
        form.style.display = 'none';
        success.classList.add('show');
      }, 300);
    }

    // ====================================
    // COUNTER ANIMATION
    // ====================================
    function animateCounter(el, end, duration = 1500) {
      let start = 0;
      const step = end / (duration / 16);
      const timer = setInterval(() => {
        start += step;
        if (start >= end) { el.textContent = (end === 99 ? '99%' : end + '+'); clearInterval(timer); }
        else el.textContent = Math.floor(start) + (el.getAttribute('data-suffix') || '+');
      }, 16);
    }

    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const nums = entry.target.querySelectorAll('.stat-number');
          nums.forEach(num => {
            const text = num.textContent;
            const val = parseInt(text);
            if (!isNaN(val)) {
              num.setAttribute('data-suffix', text.includes('%') ? '%' : '+');
              animateCounter(num, val);
            }
          });
          statsObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) statsObserver.observe(heroStats);

    // ====================================
    // CURSOR GLOW (desktop only)
    // ====================================
    if (window.innerWidth > 768) {
      const glow = document.createElement('div');
      glow.style.cssText = `
        position: fixed; pointer-events: none; z-index: 9998;
        width: 400px; height: 400px; border-radius: 50%;
        background: radial-gradient(circle, rgba(0,229,255,0.04) 0%, transparent 70%);
        transform: translate(-50%, -50%);
        transition: left 0.4s ease, top 0.4s ease;
      `;
      document.body.appendChild(glow);

      document.addEventListener('mousemove', (e) => {
        glow.style.left = e.clientX + 'px';
        glow.style.top = e.clientY + 'px';
      });
    }
 
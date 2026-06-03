/* script.js - Interactive animations and particle systems for Samurai Portfolio */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  lucide.createIcons();

  // Navigation Logic
  initNavigation();

  // Wind-Blown Leaf Particles
  initLeafParticles();





  // Loading Screen Animation
  initLoader();

  // GSAP Animations and ScrollTriggers
  initGSAPScroll();

  // Highlight Counters
  initCounters();

  // Skills Progress Bar Animations
  initSkillsProgress();

  // Art Swapper Interactive Tool
  initArtSwapper();

  // Theme Toggle (Katana Switcher)
  initThemeToggle();
});

/* =========================================================================
   1. LOADING SCREEN LOGIC
   ========================================================================= */
function initLoader() {
  const loader = document.getElementById('loader');
  const loaderBar = document.getElementById('loader-bar');
  
  // Set up initial draw values for loader SVG
  gsap.set('#crest-enso', { strokeDasharray: 300, strokeDashoffset: 300 });
  gsap.set('#crest-blade', { strokeDasharray: 100, strokeDashoffset: 100 });
  gsap.set('#crest-guard', { scale: 0, transformOrigin: 'center' });
  gsap.set('#crest-hilt', { strokeDasharray: 50, strokeDashoffset: 50 });
  
  // Create timeline for drawing the crest
  const loaderTl = gsap.timeline();
  
  loaderTl
    .to(loaderBar, { width: '40%', duration: 0.5, ease: 'power1.out' })
    .to('#crest-enso', { strokeDashoffset: 0, duration: 0.8, ease: 'power2.out' })
    .to(loaderBar, { width: '70%', duration: 0.4 })
    .to('#crest-blade', { strokeDashoffset: 0, duration: 0.5, ease: 'back.out(1.2)' })
    .to('#crest-guard', { scale: 1, duration: 0.3, ease: 'elastic.out(1, 0.5)' })
    .to('#crest-hilt', { strokeDashoffset: 0, duration: 0.3, ease: 'power1.out' })
    .to(loaderBar, { width: '100%', duration: 0.4 })
    // Fade out loader screen
    .to(loader, {
      opacity: 0,
      pointerEvents: 'none',
      duration: 0.8,
      delay: 0.2,
      onComplete: () => {
        loader.style.display = 'none';
        // Run Hero Entrance Animation
        runHeroEntrance();
      }
    });
}



/* =========================================================================
   3. BACKGROUND PARTICLES (SAKURA EMBERS)
   ========================================================================= */


/* =========================================================================
   4. NAVIGATION & MOBILE MENU
   ========================================================================= */
function initNavigation() {
  const navbar = document.getElementById('navbar');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
  const sections = document.querySelectorAll('section');

  // Shrink navbar on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.remove('h-20');
      navbar.classList.add('h-16', 'bg-samurai-dark/90', 'shadow-lg');
    } else {
      navbar.classList.remove('h-16', 'bg-samurai-dark/90', 'shadow-lg');
      navbar.classList.add('h-20');
    }

    // ScrollSpy active indicator check
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop - 120) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active-nav-link');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active-nav-link');
      }
    });
  });

  // Mobile Menu toggle
  mobileMenuBtn.addEventListener('click', () => {
    const isHidden = mobileMenu.classList.contains('hidden');
    if (isHidden) {
      mobileMenu.classList.remove('hidden');
      gsap.fromTo(mobileMenu, { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.3 });
      mobileMenuBtn.innerHTML = '<i data-lucide="x" class="w-6 h-6"></i>';
    } else {
      gsap.to(mobileMenu, {
        opacity: 0,
        y: -20,
        duration: 0.2,
        onComplete: () => {
          mobileMenu.classList.add('hidden');
        }
      });
      mobileMenuBtn.innerHTML = '<i data-lucide="menu" class="w-6 h-6"></i>';
    }
    lucide.createIcons();
  });

  // Close mobile menu on click link
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
      mobileMenuBtn.innerHTML = '<i data-lucide="menu" class="w-6 h-6"></i>';
      lucide.createIcons();
    });
  });
}

/* =========================================================================
   5. GSAP ENTRANCES & SCROLL ANIMATIONS
   ========================================================================= */
function runHeroEntrance() {
  const tl = gsap.timeline();
  
  tl.from('#home h1', {
    y: 50,
    opacity: 0,
    duration: 1.0,
    ease: 'power3.out'
  })
  .from('#home p', {
    y: 30,
    opacity: 0,
    duration: 0.8,
    ease: 'power2.out'
  }, '-=0.6')
  .from('#home .btn-slash', {
    y: 20,
    opacity: 0,
    stagger: 0.15,
    duration: 0.6,
    ease: 'power2.out'
  }, '-=0.5')
  .from('.lg\\:col-span-5', {
    x: 50,
    opacity: 0,
    duration: 1.0,
    ease: 'power3.out'
  }, '-=0.8');
}

function initGSAPScroll() {
  // Register ScrollTrigger
  gsap.registerPlugin(ScrollTrigger);

  // Animate Section Titles
  const sectionHeaders = document.querySelectorAll('section [class*="text-center"]');
  sectionHeaders.forEach(header => {
    gsap.from(header, {
      scrollTrigger: {
        trigger: header,
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      y: 40,
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out'
    });
  });

  // Projects Fade Entrance
  const projectCards = document.querySelectorAll('#projects .glass-card');
  projectCards.forEach((card, index) => {
    gsap.from(card, {
      scrollTrigger: {
        trigger: card,
        start: 'top 90%',
        toggleActions: 'play none none none'
      },
      y: 50,
      opacity: 0,
      duration: 0.8,
      delay: index * 0.1,
      ease: 'power2.out'
    });
  });

  // Startups Timeline Entrance
  const timelineItems = document.querySelectorAll('#startups .group');
  timelineItems.forEach((item, index) => {
    const alignLeft = index % 2 === 0;
    
    gsap.from(item.querySelector('.glass-card'), {
      scrollTrigger: {
        trigger: item,
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      x: alignLeft ? 40 : -40,
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out'
    });

    gsap.from(item.querySelector('.timeline-dot'), {
      scrollTrigger: {
        trigger: item,
        start: 'top 85%'
      },
      scale: 0,
      duration: 0.5,
      ease: 'back.out(2)'
    });
  });

  // Resume Section Entrances
  gsap.from('#resume .lg\\:col-span-7', {
    scrollTrigger: {
      trigger: '#resume',
      start: 'top 80%',
      toggleActions: 'play none none none'
    },
    x: -50,
    opacity: 0,
    duration: 1.0,
    ease: 'power3.out'
  });

  gsap.from('#resume .lg\\:col-span-5', {
    scrollTrigger: {
      trigger: '#resume',
      start: 'top 80%',
      toggleActions: 'play none none none'
    },
    x: 50,
    opacity: 0,
    duration: 1.0,
    ease: 'power3.out'
  });
}

/* =========================================================================
   6. COUNT UP STATS LOGIC
   ========================================================================= */
function initCounters() {
  const counters = document.querySelectorAll('.count-up');
  
  counters.forEach(counter => {
    const target = parseFloat(counter.getAttribute('data-target'));
    const decimals = parseInt(counter.getAttribute('data-decimals')) || 0;
    
    ScrollTrigger.create({
      trigger: counter,
      start: 'top 90%',
      onEnter: () => {
        let currentVal = 0;
        const duration = 1.5; // in seconds
        const stepTime = 20; // 50 fps
        const totalSteps = (duration * 1000) / stepTime;
        const increment = target / totalSteps;
        let step = 0;
        
        const timer = setInterval(() => {
          step++;
          currentVal += increment;
          if (step >= totalSteps) {
            clearInterval(timer);
            counter.innerText = target.toFixed(decimals);
          } else {
            counter.innerText = currentVal.toFixed(decimals);
          }
        }, stepTime);
      },
      once: true
    });
  });
}

/* =========================================================================
   7. SKILLS BAR PROGRESS ANIMATIONS
   ========================================================================= */
function initSkillsProgress() {
  const skillBars = document.querySelectorAll('.bar-anim');
  
  skillBars.forEach(bar => {
    const targetVal = bar.getAttribute('data-val');
    
    ScrollTrigger.create({
      trigger: bar,
      start: 'top 95%',
      onEnter: () => {
        gsap.to(bar, {
          width: targetVal,
          duration: 1.2,
          ease: 'power2.out'
        });
      },
      once: true
    });
  });
}

/* =========================================================================
   8. INTERACTIVE ART SWAPPER FOR HERO SECTION
   ========================================================================= */
function initArtSwapper() {
  const artBtn = document.getElementById('switch-art-btn');
  const imgElement = document.getElementById('hero-samurai-img');
  
  if (!artBtn || !imgElement) return;
  
  // List of images
  const images = [
    'images/samurai1.jpg',
    'images/samurai2.jpg'
  ];
  let currentIndex = 0;
  
  artBtn.addEventListener('click', () => {
    // Fade out image
    gsap.to(imgElement, {
      opacity: 0,
      scale: 0.95,
      duration: 0.3,
      onComplete: () => {
        // Toggle index
        currentIndex = (currentIndex + 1) % images.length;
        imgElement.setAttribute('src', images[currentIndex]);
        
        // Fade in new image
        gsap.to(imgElement, {
          opacity: 0.85,
          scale: 1,
          duration: 0.4,
          ease: 'power2.out'
        });
      }
    });
  });
}

/* =========================================================================
   9. THEME TOGGLE (KATANA LIGHT/DARK MODE SWITCHER)
   ========================================================================= */
function initThemeToggle() {
  const toggleBtn = document.getElementById('theme-toggle-btn');
  const toggleMobileBtn = document.getElementById('theme-toggle-mobile-btn');
  const body = document.body;

  // Check saved theme or default to light
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    body.classList.add('dark-theme');
  }

  function toggleTheme() {
    body.classList.toggle('dark-theme');
    const isDark = body.classList.contains('dark-theme');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    
    // Rotate the katana sword icon 360 degrees for a playful micro-interaction
    const swordIcons = document.querySelectorAll('[data-lucide="sword"]');
    gsap.fromTo(swordIcons, 
      { rotation: 45 }, 
      { rotation: 405, duration: 0.6, ease: 'back.out(1.2)' }
    );
  }

  if (toggleBtn) toggleBtn.addEventListener('click', toggleTheme);
  if (toggleMobileBtn) toggleMobileBtn.addEventListener('click', toggleTheme);
}

/* =========================================================================
   10. BACKGROUND PARTICLES (WIND-BLOWN BLACK LEAVES)
   ========================================================================= */
function initLeafParticles() {
  const canvas = document.getElementById('leaf-canvas');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;
  
  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const leaves = [];
  const maxLeaves = 35; // clean, subtle particle count so it does not distract

  class Leaf {
    constructor() {
      this.reset();
      // Distribute evenly vertically at start
      this.y = Math.random() * height;
      this.x = Math.random() * width;
    }

    reset() {
      // Wind blowing left-to-right, so spawn leaves mostly on the left
      this.x = -40;
      this.y = Math.random() * height;
      
      // Leaf sizes (small as requested)
      this.length = 8 + Math.random() * 12;
      this.width = 4 + Math.random() * 5;
      
      // Speeds: diagonal drift
      this.speedX = 1.0 + Math.random() * 1.8; // Blows horizontally
      this.speedY = 0.3 + Math.random() * 0.8;  // Drifts downwards slightly
      
      // Wind turbulance / swing
      this.swingSpeed = 0.02 + Math.random() * 0.03;
      this.swingStep = Math.random() * 100;
      this.swingForce = 0.3 + Math.random() * 0.6;
      
      // Rotations
      this.rotation = Math.random() * 360;
      this.rotationSpeed = (Math.random() - 0.5) * 0.03;
      
      // Leaf opacity
      this.opacity = 0.08 + Math.random() * 0.14;
    }

    update() {
      this.x += this.speedX + Math.sin(this.swingStep) * this.swingForce;
      this.y += this.speedY;
      this.swingStep += this.swingSpeed;
      this.rotation += this.rotationSpeed;

      // Reset when blown off screen
      if (this.x > width + 40 || this.y > height + 40) {
        this.reset();
      }
    }

    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rotation);
      
      // Determine leaf color based on active theme
      const isDark = document.body.classList.contains('dark-theme');
      // Light mode -> subtle charcoal leaves, Dark mode -> subtle silver leaves
      const color = isDark ? `rgba(248, 249, 250, ${this.opacity})` : `rgba(26, 26, 26, ${this.opacity})`;
      
      ctx.fillStyle = color;
      
      ctx.beginPath();
      // Draw a classic elliptic leaf shape using two bezier curves
      ctx.moveTo(0, -this.length / 2);
      ctx.quadraticCurveTo(this.width, 0, 0, this.length / 2);
      ctx.quadraticCurveTo(-this.width, 0, 0, -this.length / 2);
      ctx.fill();
      
      ctx.restore();
    }
  }

  // Populate leaf list
  for (let i = 0; i < maxLeaves; i++) {
    leaves.push(new Leaf());
  }

  function animateLeaves() {
    ctx.clearRect(0, 0, width, height);
    leaves.forEach(leaf => {
      leaf.update();
      leaf.draw();
    });
    requestAnimationFrame(animateLeaves);
  }

  animateLeaves();
}

/* =========================================================================
   11. DIRECT RESUME DOWNLOAD FUNCTION
   ========================================================================= */
window.downloadResume = function() {
  const page1 = 'images/resume1.jpg';
  const page2 = 'images/resume2.jpg';
  
  // Link for page 1
  const link1 = document.createElement('a');
  link1.href = page1;
  link1.download = 'Sudipta_Naiya_Resume_Page1.jpg';
  document.body.appendChild(link1);
  link1.click();
  document.body.removeChild(link1);
  
  // Link for page 2 (with 350ms delay to prevent browser popup block)
  setTimeout(() => {
    const link2 = document.createElement('a');
    link2.href = page2;
    link2.download = 'Sudipta_Naiya_Resume_Page2.jpg';
    document.body.appendChild(link2);
    link2.click();
    document.body.removeChild(link2);
  }, 350);
};

/* ==========================================================================
   NATURE'S NOIR - PREMIUM INTERACTIVE LANDING PAGE SCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* --------------------------------------------------------------------------
     1. LUXURY LOADER
     -------------------------------------------------------------------------- */
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    if (loader) {
      loader.style.opacity = '0';
      setTimeout(() => {
        loader.style.display = 'none';
      }, 800);
    }
  });

  // Fallback in case window load takes too long
  setTimeout(() => {
    if (loader && loader.style.display !== 'none') {
      loader.style.opacity = '0';
      setTimeout(() => {
        loader.style.display = 'none';
      }, 800);
    }
  }, 3500);


  /* --------------------------------------------------------------------------
     2. CUSTOM CURSOR GLOW
     -------------------------------------------------------------------------- */
  const cursorGlow = document.getElementById('cursorGlow');
  let mouseX = 0, mouseY = 0;
  let cursorX = 0, cursorY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  // Smooth cursor follow trailing animation using RequestAnimationFrame
  function animateCursor() {
    // Linear interpolation (Lerp) for fluid tracking
    const dx = mouseX - cursorX;
    const dy = mouseY - cursorY;
    cursorX += dx * 0.15;
    cursorY += dy * 0.15;

    if (cursorGlow) {
      cursorGlow.style.left = `${cursorX}px`;
      cursorGlow.style.top = `${cursorY}px`;
    }

    requestAnimationFrame(animateCursor);
  }
  animateCursor();


  /* --------------------------------------------------------------------------
     3. STICKY NAVBAR & PROGRESS BAR FALLBACKS
     -------------------------------------------------------------------------- */
  const mainHeader = document.getElementById('mainHeader');
  const scrollProgressBar = document.getElementById('scrollProgressBar');
  const hasScrollDrivenAnimation = CSS.supports('(animation-timeline: scroll()) and (animation-range: 0% 100%)');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    
    // JS Fallback for Header Transition on scroll
    if (!hasScrollDrivenAnimation && mainHeader) {
      if (scrollY > 50) {
        mainHeader.classList.add('scrolled');
      } else {
        mainHeader.classList.remove('scrolled');
      }
    }

    // JS Fallback for Scroll Progress Bar
    if (!hasScrollDrivenAnimation && scrollProgressBar) {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercentage = scrollHeight > 0 ? (scrollY / scrollHeight) : 0;
      scrollProgressBar.style.transform = `scaleX(${scrollPercentage})`;
    }
  });


  /* --------------------------------------------------------------------------
     4. MOBILE MENU OVERLAY
     -------------------------------------------------------------------------- */
  const mobileNavToggle = document.getElementById('mobileNavToggle');
  const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  if (mobileNavToggle && mobileMenuOverlay) {
    mobileNavToggle.addEventListener('click', () => {
      const isExpanded = mobileNavToggle.getAttribute('aria-expanded') === 'true';
      mobileNavToggle.setAttribute('aria-expanded', !isExpanded);
      mobileNavToggle.classList.toggle('active');
      mobileMenuOverlay.classList.toggle('active');
      document.body.classList.toggle('no-scroll');
    });

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileNavToggle.setAttribute('aria-expanded', 'false');
        mobileNavToggle.classList.remove('active');
        mobileMenuOverlay.classList.remove('active');
        document.body.classList.remove('no-scroll');
      });
    });
  }


  /* --------------------------------------------------------------------------
     5. RIPPLE CLICK BUTTONS
     -------------------------------------------------------------------------- */
  const rippleButtons = document.querySelectorAll('.ripple-btn');

  rippleButtons.forEach(button => {
    button.addEventListener('click', function(e) {
      // Calculate coordinates relative to the button
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Create a ripple span element
      const ripple = document.createElement('span');
      ripple.classList.add('ripple');
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;

      // Append and cleanup
      this.appendChild(ripple);
      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });


  /* --------------------------------------------------------------------------
     6. HERO FLOATING PARALLAX (MOUSE INTERACTION)
     -------------------------------------------------------------------------- */
  const heroSection = document.getElementById('home');
  const floatingParticles = document.querySelectorAll('.floating-particle');

  if (heroSection) {
    heroSection.addEventListener('mousemove', (e) => {
      const rect = heroSection.getBoundingClientRect();
      // Mouse coordinates centered around center of screen
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      floatingParticles.forEach(particle => {
        const speed = parseFloat(particle.getAttribute('data-speed')) || 0.1;
        // Shift particle position gently
        const tx = x * speed;
        const ty = y * speed;
        particle.style.transform = `translate3d(${tx}px, ${ty}px, 0) rotate(${tx * 0.1}deg)`;
      });
    });
  }


  /* --------------------------------------------------------------------------
     7. REVEAL ON SCROLL (INTERSECTION OBSERVER)
     -------------------------------------------------------------------------- */
  const revealElements = document.querySelectorAll('.reveal-fade-up, .reveal-left, .reveal-right');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // Unobserve once animated
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px' // Trigger slightly before element enters
  });

  revealElements.forEach(el => revealObserver.observe(el));


  /* --------------------------------------------------------------------------
     8. 3D CARD TILT (VANILLA JS TILT EFFECT)
     -------------------------------------------------------------------------- */
  const tiltCards = document.querySelectorAll('[data-tilt]');

  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left; // Mouse x relative to card
      const y = e.clientY - rect.top;  // Mouse y relative to card
      
      const width = rect.width;
      const height = rect.height;

      // Calculate tilt degrees (-10 to 10 degrees max)
      const tiltX = ((y / height) - 0.5) * -20;
      const tiltY = ((x / width) - 0.5) * 20;

      card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-8px)`;
      card.style.transition = 'transform 0.15s ease-out';
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
      card.style.transition = 'transform 0.5s ease';
    });
  });


  /* --------------------------------------------------------------------------
     9. TESTIMONIAL CAROUSEL SLIDER
     -------------------------------------------------------------------------- */
  const testimonialSlider = document.getElementById('testimonialSlider');
  const testimonialSlides = document.querySelectorAll('.testimonial-slide');
  const sliderDots = document.querySelectorAll('.slider-dot');
  let currentSlide = 0;
  let slideInterval;

  function showSlide(index) {
    if (!testimonialSlider || testimonialSlides.length === 0) return;
    
    // Boundary check
    if (index >= testimonialSlides.length) currentSlide = 0;
    else if (index < 0) currentSlide = testimonialSlides.length - 1;
    else currentSlide = index;

    // Shift slider track
    testimonialSlider.style.transform = `translateX(-${currentSlide * 100}%)`;

    // Toggle active classes
    testimonialSlides.forEach((slide, idx) => {
      if (idx === currentSlide) {
        slide.classList.add('active');
      } else {
        slide.classList.remove('active');
      }
    });

    sliderDots.forEach((dot, idx) => {
      if (idx === currentSlide) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  }

  function startAutoplay() {
    slideInterval = setInterval(() => {
      showSlide(currentSlide + 1);
    }, 6000); // Autoslide every 6 seconds
  }

  function resetAutoplay() {
    clearInterval(slideInterval);
    startAutoplay();
  }

  if (sliderDots.length > 0) {
    sliderDots.forEach(dot => {
      dot.addEventListener('click', () => {
        const slideIndex = parseInt(dot.getAttribute('data-slide'));
        showSlide(slideIndex);
        resetAutoplay();
      });
    });
    
    startAutoplay();
  }


  /* --------------------------------------------------------------------------
     10. BRAND STATISTICS COUNTER ANIMATION
     -------------------------------------------------------------------------- */
  const statsContainer = document.getElementById('statsContainer');
  const statNumbers = document.querySelectorAll('.stat-number');
  let animatedStats = false;

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target')) || 0;
    const duration = 2000; // 2 seconds animation
    const startTime = performance.now();

    function updateCounter(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Ease out cubic function for smooth decay
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const currentValue = Math.floor(easeProgress * target);

      // Add comma formatting
      el.textContent = currentValue.toLocaleString() + (target >= 100 ? '+' : '');

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        el.textContent = target.toLocaleString() + (target >= 100 ? '+' : '');
      }
    }

    requestAnimationFrame(updateCounter);
  }

  if (statsContainer && statNumbers.length > 0) {
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !animatedStats) {
          statNumbers.forEach(num => animateCounter(num));
          animatedStats = true; // Run once
          statsObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.2
    });

    statsObserver.observe(statsContainer);
  }


  /* --------------------------------------------------------------------------
     11. BACK TO TOP BUTTON
     -------------------------------------------------------------------------- */
  const backToTopBtn = document.getElementById('backToTopBtn');

  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 500) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }


  /* --------------------------------------------------------------------------
     12. MAGNETIC BUTTONS EFFECT
     -------------------------------------------------------------------------- */
  const magneticButtons = document.querySelectorAll('.magnetic-btn');

  magneticButtons.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      // Translate button coordinates slightly towards mouse offset (max 10px translate)
      btn.style.transform = `translate3d(${x * 0.25}px, ${y * 0.25}px, 0)`;
      btn.style.transition = 'transform 0.1s ease-out';
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate3d(0, 0, 0)';
      btn.style.transition = 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
    });
  });


  /* --------------------------------------------------------------------------
     13. CONTACT FORM ANIMATIONS & ALERTS
     -------------------------------------------------------------------------- */
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = contactForm.querySelector('.btn-submit');
      const submitText = submitBtn.querySelector('span');
      const originalText = submitText.textContent;

      // Transition to sending state
      submitBtn.style.pointerEvents = 'none';
      submitBtn.style.opacity = '0.7';
      submitText.textContent = 'Sending Gifting Inquiry...';

      setTimeout(() => {
        // Successful submission mock
        alert(`Dear ${document.getElementById('userName').value},\n\nThank you for reaching out to Nature's Noir! Your gifting inquiry has been received. Our luxury concierge specialist will connect with you on WhatsApp/Phone (+91 ${document.getElementById('userPhone').value}) within 2 hours.\n\nDark by Nature.`);
        
        contactForm.reset();
        submitBtn.style.pointerEvents = 'auto';
        submitBtn.style.opacity = '1';
        submitText.textContent = originalText;
      }, 1500);
    });
  }


  /* --------------------------------------------------------------------------
     14. ACTIVE LINK SCROLL HIGHLIGHT
     -------------------------------------------------------------------------- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let currentSectionId = '';
    const scrollPosition = window.scrollY + 120; // offset navigation height

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;

      if (scrollPosition >= top && scrollPosition < top + height) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  });

});

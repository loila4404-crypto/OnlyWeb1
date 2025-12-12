// ==========================================
// OnlyFans Liker Website - Main JavaScript
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
  // Mobile menu toggle
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');
  const navButtons = document.querySelector('.nav-buttons');

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', function() {
      navLinks.classList.toggle('active');
      navButtons.classList.toggle('active');
    });
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Navbar scroll effect
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Animate elements on scroll
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
      }
    });
  }, observerOptions);

  document.querySelectorAll('.feature-card, .download-card, .pricing-card, .docs-card').forEach(el => {
    el.classList.add('animate-prepare');
    observer.observe(el);
  });

  // Stats counter animation
  const stats = document.querySelectorAll('.stat-value');
  const statsObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  stats.forEach(stat => statsObserver.observe(stat));

  function animateCounter(element) {
    const target = element.textContent;
    const isPercentage = target.includes('%');
    const isPlus = target.includes('+');
    const number = parseFloat(target.replace(/[^0-9.]/g, ''));
    const suffix = target.replace(/[0-9.]/g, '');
    
    let current = 0;
    const increment = number / 50;
    const timer = setInterval(function() {
      current += increment;
      if (current >= number) {
        clearInterval(timer);
        element.textContent = target;
      } else {
        element.textContent = Math.floor(current) + suffix;
      }
    }, 30);
  }
});

// GitHub releases API
async function getLatestRelease() {
  try {
    const response = await fetch('https://api.github.com/repos/loila4404-crypto/OnlyCliker/releases/latest');
    const data = await response.json();
    
    // Update version badges
    document.querySelectorAll('.version').forEach(el => {
      if (!el.textContent.includes('Скоро')) {
        el.textContent = `v${data.tag_name} • ${formatSize(data.assets[0]?.size || 0)}`;
      }
    });
    
    return data;
  } catch (error) {
    console.log('Could not fetch release info:', error);
  }
}

function formatSize(bytes) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
}

// Call on page load
getLatestRelease();


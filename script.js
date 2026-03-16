// === BURGER MENU FUNCTIONALITY ===

document.addEventListener('DOMContentLoaded', function() {
  const burgerBtn = document.getElementById('burgerBtn');
  const navbar = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.navlinks a');
  const hasSubmenu = document.querySelectorAll('.has-submenu > a');

  // Toggle burger menu
  if (burgerBtn) {
    burgerBtn.addEventListener('click', function() {
      burgerBtn.classList.toggle('active');
      navbar.classList.toggle('mobile-open');
      burgerBtn.setAttribute('aria-expanded', burgerBtn.getAttribute('aria-expanded') === 'false' ? 'true' : 'false');
    });
  }

  // Close menu when a link is clicked
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      // Don't close if it's a submenu trigger
      if (!this.parentElement.classList.contains('has-submenu')) {
        closeMobileMenu();
      }
    });
  });

  // Submenu toggle for mobile
  hasSubmenu.forEach(submenuTrigger => {
    submenuTrigger.addEventListener('click', function(e) {
      e.preventDefault();
      const submenu = this.nextElementSibling;
      
      // Close other submenus
      document.querySelectorAll('.submenu.active').forEach(menu => {
        if (menu !== submenu) {
          menu.classList.remove('active');
        }
      });

      // Toggle current submenu
      if (submenu && submenu.classList.contains('submenu')) {
        submenu.classList.toggle('active');
        this.setAttribute('aria-expanded', submenu.classList.contains('active') ? 'true' : 'false');
      }
    });
  });

  // Close menu when clicking outside
  document.addEventListener('click', function(e) {
    if (!e.target.closest('header')) {
      closeMobileMenu();
      // Also close submenus
      document.querySelectorAll('.submenu.active').forEach(menu => {
        menu.classList.remove('active');
      });
    }
  });

  // Close menu on window resize
  window.addEventListener('resize', function() {
    if (window.innerWidth > 768) {
      closeMobileMenu();
    }
  });

  // Function to close mobile menu
  function closeMobileMenu() {
    if (burgerBtn && navbar) {
      burgerBtn.classList.remove('active');
      navbar.classList.remove('mobile-open');
      burgerBtn.setAttribute('aria-expanded', 'false');
    }
  }

  // Keyboard navigation (ESC key closes menu)
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      closeMobileMenu();
      document.querySelectorAll('.submenu.active').forEach(menu => {
        menu.classList.remove('active');
      });
    }
  });

  // Mobile submenu handling
  if (window.innerWidth <= 768) {
    hasSubmenu.forEach(trigger => {
      // Prevent default link behavior on mobile
      trigger.addEventListener('click', function(e) {
        if (window.innerWidth <= 768) {
          e.preventDefault();
        }
      });
    });
  }
});

// === SMOOTH SCROLL & PERFORMANCE OPTIMIZATIONS ===

// Smooth scroll already set in CSS, but add passive event listeners for better performance
document.addEventListener('scroll', function() {
  // Your scroll event handler if needed
}, { passive: true });

// Prevent layout shift on scroll bar
const root = document.documentElement;
const scrollWidth = window.innerWidth - document.documentElement.clientWidth;
if (scrollWidth > 0) {
  root.style.setProperty('--scrollbar-width', scrollWidth + 'px');
}

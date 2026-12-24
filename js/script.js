/**
 * BCSL504 Web Technology Lab Assignment 1
 * Custom JavaScript & jQuery Interactive Functions
 */

document.addEventListener('DOMContentLoaded', () => {
  // Set current year in footer
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Mobile Menu Toggle using vanilla JS
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');

  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', () => {
      if (mobileNav.style.display === 'flex') {
        mobileNav.style.display = 'none';
      } else {
        mobileNav.style.display = 'flex';
      }
    });
  }

  // Highlight active navigation link based on current filename
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const allNavLinks = document.querySelectorAll('.nav-links a, .mobile-nav a');
  
  allNavLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // jQuery Interactive Enhancements
  if (typeof window.jQuery !== 'undefined') {
    $(document).ready(() => {
      // Fade in main content smoothly
      $('.main-content').hide().fadeIn(600);

      // Animate skill progress bars on load
      $('.progress-fill').each(function() {
        const targetWidth = $(this).data('width') || '85%';
        $(this).css('width', '0%').animate({
          width: targetWidth
        }, 1200);
      });

      // Interactive hover effects on cards
      $('.card').hover(
        function() {
          $(this).css('transform', 'translateY(-4px)');
        },
        function() {
          $(this).css('transform', 'translateY(0px)');
        }
      );

      // Contact Form Validation & Success Simulation
      $('#contactForm').on('submit', function(e) {
        e.preventDefault();
        let isValid = true;

        const name = $('#name').val().trim();
        const email = $('#email').val().trim();
        const subject = $('#subject').val().trim();
        const message = $('#message').val().trim();

        if (name === '') {
          $('#nameError').text('Please enter your full name.').show();
          isValid = false;
        } else {
          $('#nameError').hide();
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email === '' || !emailRegex.test(email)) {
          $('#emailError').text('Please enter a valid email address.').show();
          isValid = false;
        } else {
          $('#emailError').hide();
        }

        if (subject === '') {
          $('#subjectError').text('Please enter a subject.').show();
          isValid = false;
        } else {
          $('#subjectError').hide();
        }

        if (message === '') {
          $('#messageError').text('Please enter your message.').show();
          isValid = false;
        } else {
          $('#messageError').hide();
        }

        if (isValid) {
          $('#contactForm').fadeOut(400, function() {
            $('#formSuccessMsg')
              .html('Thank you, <strong>' + escapeHtml(name) + '</strong>! Your message has been received successfully. (Note: This is a static portfolio assignment.)')
              .fadeIn(400);
          });
        }
      });
    });
  }
});

// Helper function to prevent XSS when displaying user inputs
function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// Print Resume Function
function printResume() {
  window.print();
}

document.addEventListener('DOMContentLoaded', () => {
  // Highlight active nav link based on current URL
  const navLinks = document.querySelectorAll('.nav-link');
  const currentPath = window.location.pathname;
  
  navLinks.forEach(link => {
    // Basic logic to match href with path (handles index.html vs empty path cases)
    if (link.getAttribute('href') === currentPath.split('/').pop() || 
        (currentPath.endsWith('/') && link.getAttribute('href') === 'index.html')) {
      link.classList.add('active');
    }
  });

  // Basic Form Validation Simulation
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();
      let valid = true;

      // Simple checks
      if (!name) { valid = false; alert('Please enter your name.'); }
      if (!email || !/^\S+@\S+\.\S+$/.test(email)) { valid = false; alert('Please enter a valid email address.'); }
      if (!message) { valid = false; alert('Please enter a message.'); }

      if (valid) {
        // Show success alert instead of actually submitting to nowhere
        alert('Thank you for reaching out, ' + name + '! Your message has been simulated successfully.');
        contactForm.reset();
      }
    });
  }
});



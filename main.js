document.addEventListener("DOMContentLoaded", () => {
  // --- 1. Navbar Logic & Smooth Scroll Highlight ---
  const navLinks = document.querySelectorAll("#navbar .nav-link");
  // Set the 'active' class based on the current scroll position
  const sections = document.querySelectorAll("section, header");
  const options = {
      rootMargin: '-80px 0px 0px 0px', // Offset for the fixed navbar height
      threshold: 0.5 
  };
  const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
          if (entry.isIntersecting) {
              const currentId = entry.target.id;
              navLinks.forEach(link => {
                  link.classList.remove("active");
                  if (link.getAttribute("href") === `#${currentId}`) {
                      link.classList.add("active");
                  }
              });
          }
      });
  }, options);
  // Observe all sections and the hero header
  sections.forEach(section => {
      observer.observe(section);
  });
  // --- 2. Form Validation (Contact and Reserve) ---
  // Generic function to handle Bootstrap form validation
  function handleFormValidation(formId) {
    const form = document.getElementById(formId);
    form.addEventListener("submit", e => {
      if (!form.checkValidity()) {
        e.preventDefault(); 
        e.stopPropagation();
        form.classList.add("was-validated");
      } else {
        // If valid, show alert and reset
        e.preventDefault();
        alert(formId === "contactForm" ? "Message sent successfully!" : "Reservation confirmed! We look forward to seeing you.");
        form.reset();
        form.classList.remove("was-validated");
        
        // Close the modal after successful reservation
        if (formId === "reserveForm") {
          // Requires Bootstrap Modal JS, which is included in bootstrap.bundle.min.js
          const modal = bootstrap.Modal.getInstance(document.getElementById('reserveModal'));
          if (modal) {
            modal.hide();
          }
        }
      }
    });
  }
  handleFormValidation("contactForm");
  handleFormValidation("reserveForm");
  // --- 3. Gallery Modal Lightbox ---
  const galleryImgs = document.querySelectorAll(".gallery-img");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  galleryImgs.forEach(img => img.addEventListener("click", () => {
    lightboxImg.src = img.src;
    lightboxCaption.textContent = img.alt;
  }));
  // --- 4. Today’s Special Badge (Stretch Goal) ---
  // Note: The specific special changes based on the day of the week (0=Sun, 6=Sat)
  const specials = ["Today’s Special: BBQ Ribs", "Today’s Special: Grilled Chicken", "Today’s Special: Pasta Alfredo", "Today’s Special: Cheese Pizza", "Today’s Special: Veg Platter", "Today’s Special: Seafood Platter", "Today’s Special: Chocolate Lava Cake"];
  const today = new Date().getDay(); 
  document.getElementById("specialBadge").textContent = specials[today];
  // --- 5. Dark Mode Toggle (Stretch Goal) ---
  const body = document.body;
  const toggle = document.getElementById("darkToggle");
  const darkModeKey = "mode";
  // Set initial mode from localStorage
  const currentMode = localStorage.getItem(darkModeKey);
  if (currentMode === "dark") {
      body.classList.add("dark-mode");
      toggle.textContent = "☀️";
  } else {
      toggle.textContent = "🌙";
  }
  // Toggle event listener
  toggle.addEventListener("click", () => {
    body.classList.toggle("dark-mode");
    const newMode = body.classList.contains("dark-mode") ? "dark" : "light";
    localStorage.setItem(darkModeKey, newMode);
    toggle.textContent = newMode === "dark" ? "☀️" : "🌙";
  });
  // --- 6. Footer Year ---
  document.getElementById("year").textContent = new Date().getFullYear();
});
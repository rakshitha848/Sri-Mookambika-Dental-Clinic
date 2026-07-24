// Navigation SPA switching functionality
function navigateTo(pageId) {
    // Hide all sections
    const sections = document.querySelectorAll('.page-section');
    sections.forEach(section => {
        section.classList.remove('active');
    });

    // Show target section
    const targetSection = document.getElementById(pageId + '-page');
    if (targetSection) {
        targetSection.classList.add('active');
    }

    // Update active navbar state
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + pageId) {
            link.classList.add('active');
        }
    });

    // Collapse mobile menu if open
    const navMenu = document.getElementById('navMenu');
    navMenu.classList.remove('active');

    // Scroll back to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', () => {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');

    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Dynamic Year setup
    document.getElementById('year').textContent = new Date().getFullYear();
});

// Gallery Filter Action
function filterGallery(category) {
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => btn.classList.remove('active'));

    // Highlight active button
    event.target.classList.add('active');

    const items = document.querySelectorAll('.gallery-item');
    items.forEach(item => {
        if (category === 'all' || item.getAttribute('data-category') === category) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
}

// Contact Form Handler
function handleFormSubmit(e) {
    e.preventDefault();
    alert("Thank you! Your appointment request has been submitted. We will contact you shortly.");
    document.getElementById('contactForm').reset();
}
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');

function showSlide(index) {
  // Remove 'active' class from all slides
  slides.forEach((slide) => slide.classList.remove('active'));

  // Handle loop boundary conditions
  if (index >= slides.length) {
    currentSlide = 0;
  } else if (index < 0) {
    currentSlide = slides.length - 1;
  } else {
    currentSlide = index;
  }

  // Add 'active' class to current slide
  slides[currentSlide].classList.add('active');
}

function nextSlide() {
  showSlide(currentSlide + 1);
}

function prevSlide() {
  showSlide(currentSlide - 1);
}

// Optional: Auto-play slider every 4 seconds
setInterval(nextSlide, 4000);
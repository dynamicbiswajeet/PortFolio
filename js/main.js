// Mobile menu toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle?.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    menuToggle.setAttribute('aria-expanded', 
        menuToggle.getAttribute('aria-expanded') === 'true' ? 'false' : 'true'
    );
});

// Close mobile menu when clicking on a nav link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        menuToggle?.setAttribute('aria-expanded', 'false');
    });
});

// Header scroll effect
const header = document.querySelector('.header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // Add/remove scrolled class based on scroll position
    if (currentScroll > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    // Hide header on scroll down, show on scroll up
    if (currentScroll > lastScroll && currentScroll > 100) {
        header.style.transform = 'translateY(-100%)';
    } else {
        header.style.transform = 'translateY(0)';
    }
    
    lastScroll = currentScroll;
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80, // Account for fixed header
                behavior: 'smooth'
            });
        }
    });
});

// Set active link based on scroll position
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Project video controls
document.addEventListener('DOMContentLoaded', () => {
    const projectVideos = document.querySelectorAll('.project-video');
    const playButtons = document.querySelectorAll('.play-button');

    playButtons.forEach((button, index) => {
        const video = projectVideos[index];
        const card = button.closest('.project-card');
        
        // Toggle play/pause on button click
        button.addEventListener('click', (e) => {
            e.stopPropagation();
            if (video.paused) {
                video.play();
                button.innerHTML = '<i class="fas fa-pause"></i>';
                card.classList.add('video-playing');
            } else {
                video.pause();
                button.innerHTML = '<i class="fas fa-play"></i>';
                card.classList.remove('video-playing');
            }
        });

        // Toggle play/pause on video click
        video.addEventListener('click', (e) => {
            e.stopPropagation();
            if (video.paused) {
                video.play();
                button.innerHTML = '<i class="fas fa-pause"></i>';
                card.classList.add('video-playing');
            } else {
                video.pause();
                button.innerHTML = '<i class="fas fa-play"></i>';
                card.classList.remove('video-playing');
            }
        });

        // Reset button when video ends
        video.addEventListener('ended', () => {
            button.innerHTML = '<i class="fas fa-play"></i>';
            video.currentTime = 0;
            card.classList.remove('video-playing');
        });
    });

    // Pause all other videos when one is playing
    projectVideos.forEach(video => {
        video.addEventListener('play', () => {
            projectVideos.forEach(otherVideo => {
                if (otherVideo !== video && !otherVideo.paused) {
                    otherVideo.pause();
                    otherVideo.currentTime = 0;
                    const otherButton = otherVideo.closest('.project-card').querySelector('.play-button');
                    if (otherButton) {
                        otherButton.innerHTML = '<i class="fas fa-play"></i>';
                    }
                }
            });
        });
    });
});

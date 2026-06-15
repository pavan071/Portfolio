document.addEventListener('DOMContentLoaded', () => {
    // 1. Set Current Year in Footer
    document.getElementById('year').textContent = new Date().getFullYear();

    // 2. Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. Typewriter Effect
    const textToType = "Crafting digital experiences & scalable backends.";
    const typeContainer = document.querySelector('.typewriter-text');
    let i = 0;
    
    function typeWriter() {
        if (i < textToType.length) {
            typeContainer.innerHTML += textToType.charAt(i);
            i++;
            setTimeout(typeWriter, 50);
        }
    }
    setTimeout(typeWriter, 500); // Start after small delay

    // 4. Scroll Animations (Intersection Observer)
    const fadeElements = document.querySelectorAll('.glass-panel, .projects-grid, .hero-content');
    fadeElements.forEach(el => el.classList.add('fade-in'));

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    fadeElements.forEach(el => observer.observe(el));

    // 5. Load Projects
    const projectsContainer = document.getElementById('projects-container');
    
    // You can add your projects here
    const myProjects = [
        {
            title: "Personal Portfolio Website",
            description: "A modern, responsive personal portfolio website built with HTML, CSS, and JavaScript. Features smooth scrolling, dynamic animations, and a fully functional contact form.",
            image: "🚀"
        }
    ];

    projectsContainer.innerHTML = ''; // Clear loading text
    myProjects.forEach(project => {
        const card = document.createElement('div');
        card.className = 'project-card';
        card.innerHTML = `
            <div class="project-image-placeholder">${project.image}</div>
            <div class="project-content">
                <h3 class="project-title">${project.title}</h3>
                <p class="project-desc">${project.description}</p>
                ${project.link ? `<a href="${project.link}" target="_blank" class="project-link">View Project &rarr;</a>` : ''}
            </div>
        `;
        projectsContainer.appendChild(card);
    });

    // 6. Handle Contact Form Submission via FormSubmit
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    const submitBtn = document.getElementById('submit-btn');

    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;

        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            message: document.getElementById('message').value
        };

        try {
            // Use absolute URL for local testing with Live Server
            const apiUrl = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1' || window.location.protocol === 'file:' 
                ? 'http://localhost:3000/api/contact' 
                : '/api/contact';

            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                formStatus.textContent = "Message sent successfully!";
                formStatus.style.color = '#00d2ff';
                contactForm.reset();
            } else {
                throw new Error('Failed to send message');
            }
        } catch (error) {
            formStatus.textContent = "Error: Could not send message.";
            formStatus.style.color = '#ff6b6b';
        } finally {
            submitBtn.textContent = 'Send Message';
            submitBtn.disabled = false;
            setTimeout(() => { formStatus.textContent = ''; }, 5000);
        }
    });
});

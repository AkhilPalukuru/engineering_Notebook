document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Theme Switcher ---
    let savedTheme = 'dark';

    try {
        savedTheme = localStorage.getItem('theme') || 'dark';
    } catch (e) {}

    const navContainer = document.querySelector('.nav-container');
    let themeToggleBtn = document.getElementById('theme-toggle');

    if (navContainer && !themeToggleBtn) {
        themeToggleBtn = document.createElement('button');
        themeToggleBtn.id = 'theme-toggle';
        themeToggleBtn.type = 'button';
        themeToggleBtn.className = 'theme-toggle-btn';
        navContainer.appendChild(themeToggleBtn);
    }

    function applyTheme(theme) {
        const light = theme === 'light';

        [document.documentElement, document.body].forEach(element => {
            element.classList.toggle('light-theme', light);
            element.classList.toggle('dark-theme', !light);
        });

        if (themeToggleBtn) {
            themeToggleBtn.textContent = light ? '🌙 Dark Mode' : '☀️ Light Mode';
        }
    }

    applyTheme(savedTheme);

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const newTheme = document.body.classList.contains('light-theme')
                ? 'dark'
                : 'light';

            try {
                localStorage.setItem('theme', newTheme);
            } catch (e) {}

            applyTheme(newTheme);
        });
    }

    // --- 2. Scroll Progress ---
    const progressBar = document.getElementById('scrollProgress');

    window.addEventListener('scroll', () => {
        if (!progressBar) return;

        const total = document.documentElement.scrollHeight - window.innerHeight;

        if (total > 0) {
            progressBar.style.width = `${(window.scrollY / total) * 100}%`;
        }
    });

    // --- 3. Scrollytelling ---
    const steps = document.querySelectorAll('.scrolly-step');
    const visualCards = document.querySelectorAll('.visual-card');

    if (steps.length && visualCards.length && 'IntersectionObserver' in window) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;

                const stepNumber = entry.target.getAttribute('data-step');

                visualCards.forEach(card => {
                    card.classList.toggle(
                        'active',
                        card.getAttribute('data-step') === stepNumber
                    );
                });
            });
        }, {
            rootMargin: '-30% 0px -40% 0px',
            threshold: 0.2
        });

        steps.forEach(step => observer.observe(step));
    }

    // --- 4. Project Filters ---
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(filterButton => {
                filterButton.classList.remove('active');
            });

            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            projectCards.forEach(card => {
                const categories = (card.getAttribute('data-category') || '')
                    .split(/\s+/);

                const showCard =
                    filterValue === 'all' || categories.includes(filterValue);

                card.style.display = showCard ? 'flex' : 'none';
            });
        });
    });

    // --- 5. Project Modal ---
    const modal = document.getElementById('project-modal');

    if (modal) {
        const closeModal = () => {
            modal.style.display = 'none';
            modal.setAttribute('aria-hidden', 'true');
        };

        const setText = (elementId, value) => {
            const element = document.getElementById(elementId);

            if (element) {
                element.textContent = value || '';
            }
        };

        document.querySelectorAll('.open-modal-btn').forEach(button => {
            button.addEventListener('click', () => {
                setText('modal-title', button.dataset.title);
                setText('modal-desc', button.dataset.desc);
                setText('modal-learned', button.dataset.learned);
                setText('modal-role', button.dataset.role);
                setText('modal-timeline', button.dataset.timeline);

                const githubLink = document.getElementById('modal-github');

                if (githubLink) {
                    const githubUrl = button.dataset.github || '#';
                    githubLink.setAttribute('href', githubUrl);

                    // Hide the GitHub link if no repository URL is provided.
                    githubLink.style.display =
                        githubUrl === '#' || githubUrl === 'YOUR_FIXFISHERS_GITHUB_URL'
                            ? 'none'
                            : 'inline-block';
                }

                // Show or hide optional detail sections.
                const roleSection = document.getElementById('modal-role-section');
                const timelineSection = document.getElementById('modal-timeline-section');
                const technologiesSection = document.getElementById('modal-technologies-section');
                const gallerySection = document.getElementById('modal-gallery-section');

                if (roleSection) {
                    roleSection.style.display = button.dataset.role ? 'block' : 'none';
                }

                if (timelineSection) {
                    timelineSection.style.display = button.dataset.timeline ? 'block' : 'none';
                }

                // Technologies
                const technologiesElement = document.getElementById('modal-technologies');

                if (technologiesElement) {
                    technologiesElement.innerHTML = '';

                    const technologies = (button.dataset.technologies || '')
                        .split(',')
                        .map(technology => technology.trim())
                        .filter(technology => technology);

                    technologies.forEach(technology => {
                        const tag = document.createElement('span');
                        tag.className = 'tag';
                        tag.textContent = technology;
                        technologiesElement.appendChild(tag);
                    });

                    if (technologiesSection) {
                        technologiesSection.style.display =
                            technologies.length ? 'block' : 'none';
                    }
                }

                // Screenshot Gallery
                const galleryElement = document.getElementById('modal-gallery');

                if (galleryElement) {
                    galleryElement.innerHTML = '';

                    const images = (button.dataset.images || '')
                        .split(',')
                        .map(imagePath => imagePath.trim())
                        .filter(imagePath => imagePath);

                    images.forEach(imagePath => {
                        const image = document.createElement('img');
                        image.src = imagePath;
                        image.alt = `${button.dataset.title || 'Project'} screenshot`;
                        image.loading = 'lazy';

                        galleryElement.appendChild(image);
                    });

                    if (gallerySection) {
                        gallerySection.style.display = images.length ? 'block' : 'none';
                    }
                }

                modal.style.display = 'flex';
                modal.setAttribute('aria-hidden', 'false');
            });
        });

        // Close when clicking the overlay or close button.
        modal.querySelectorAll('[data-close]').forEach(element => {
            element.addEventListener('click', closeModal);
        });

        // Close when pressing Escape.
        document.addEventListener('keydown', event => {
            if (event.key === 'Escape') {
                closeModal();
            }
        });
    }
});
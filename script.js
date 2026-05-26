document.addEventListener("DOMContentLoaded", function () {
    const navbar = document.querySelector(".navbar");
    const dots = document.querySelectorAll(".fpag-dots .dot");
    const navLinks = document.querySelectorAll(".nav-link");
    const currentPageText = document.getElementById("current-page");
    const totalPagesText = document.getElementById("total-pages");
    const progressBar = document.getElementById("scroll-line");

    const sections = Array.from(dots)
        .map(dot => document.querySelector(dot.getAttribute("href")))
        .filter(Boolean);

    if (totalPagesText) {
        totalPagesText.innerText = String(dots.length).padStart(2, "0");
    }

    function syncNavigation() {
        let currentSectionIndex = 0;
        const scrollPosition = window.scrollY + window.innerHeight / 3;

        sections.forEach((section, index) => {
            if (scrollPosition >= section.offsetTop) {
                currentSectionIndex = index;
            }
        });

        dots.forEach((dot, index) => {
            dot.classList.toggle("active", index === currentSectionIndex);

            if (index === currentSectionIndex && currentPageText) {
                currentPageText.innerText = dot.getAttribute("data-page");
            }
        });

        navLinks.forEach(link => {
            const activeSection = sections[currentSectionIndex];

            if (activeSection && link.getAttribute("href") === `#${activeSection.id}`) {
                link.classList.add("active");
            } else {
                link.classList.remove("active");
            }
        });

        const totalScrollableHeight = document.documentElement.scrollHeight - window.innerHeight;

        if (progressBar && totalScrollableHeight > 0) {
            const scrollPercentage = (window.scrollY / totalScrollableHeight) * 100;
            progressBar.style.height = `${scrollPercentage}%`;
        }

        if (navbar) {
            navbar.classList.toggle("scrolled", window.scrollY > 40);
        }
    }

    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", function (e) {
            const targetId = this.getAttribute("href");
            const targetSection = document.querySelector(targetId);

            if (!targetSection) return;

            e.preventDefault();

            window.scrollTo({
                top: targetSection.offsetTop - 95,
                behavior: "smooth"
            });
        });
    });

    window.addEventListener("scroll", syncNavigation, { passive: true });
    syncNavigation();

    const cursorDot = document.querySelector(".custom-cursor-dot");
    const cursorOutline = document.querySelector(".custom-cursor-outline");

    function createGlowParticle(x, y) {
        const particle = document.createElement("span");

        particle.style.position = "fixed";
        particle.style.left = `${x}px`;
        particle.style.top = `${y}px`;
        particle.style.width = "4px";
        particle.style.height = "4px";
        particle.style.borderRadius = "50%";
        particle.style.pointerEvents = "none";
        particle.style.zIndex = "9997";
        particle.style.background = Math.random() > 0.5 ? "#00d2ff" : "#C18DB4";
        particle.style.boxShadow = "0 0 14px currentColor";
        particle.style.opacity = "0.65";
        particle.style.transform = "translate(-50%, -50%) scale(1)";
        particle.style.transition = "transform .65s ease-out, opacity .65s ease-out";

        document.body.appendChild(particle);

        requestAnimationFrame(() => {
            const moveX = (Math.random() - 0.5) * 34;
            const moveY = (Math.random() - 0.5) * 34;

            particle.style.transform = `translate(calc(-50% + ${moveX}px), calc(-50% + ${moveY}px)) scale(0)`;
            particle.style.opacity = "0";
        });

        setTimeout(() => {
            particle.remove();
        }, 700);
    }

    if (cursorDot && cursorOutline && window.matchMedia("(min-width: 769px)").matches) {
        let mouseX = 0;
        let mouseY = 0;
        let outlineX = 0;
        let outlineY = 0;
        let particleTimer = 0;

        window.addEventListener("mousemove", function (e) {
            mouseX = e.clientX;
            mouseY = e.clientY;

            cursorDot.style.left = `${mouseX}px`;
            cursorDot.style.top = `${mouseY}px`;

            particleTimer++;

            if (particleTimer % 7 === 0) {
                createGlowParticle(mouseX, mouseY);
            }
        });

        function animateCursor() {
            outlineX += (mouseX - outlineX) * 0.18;
            outlineY += (mouseY - outlineY) * 0.18;

            cursorOutline.style.left = `${outlineX}px`;
            cursorOutline.style.top = `${outlineY}px`;

            requestAnimationFrame(animateCursor);
        }

        animateCursor();

        const interactiveTargets = document.querySelectorAll(
            "a, button, input, textarea, .mini-card, .p-card, .capsule, .hero-image-wrapper, .about-photo-3d, .star-badge-3d"
        );

        interactiveTargets.forEach(target => {
            target.addEventListener("mouseenter", () => {
                cursorDot.classList.add("hovered");
                cursorOutline.classList.add("hovered");
            });

            target.addEventListener("mouseleave", () => {
                cursorDot.classList.remove("hovered");
                cursorOutline.classList.remove("hovered");
            });
        });
    }

    const revealItems = document.querySelectorAll(".reveal-section");

    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("revealed");
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.18,
        rootMargin: "0px 0px -40px 0px"
    });

    revealItems.forEach(item => revealObserver.observe(item));

    const tiltCards = document.querySelectorAll(".tilt-card");

    tiltCards.forEach(card => {
        card.addEventListener("mousemove", function (e) {
            if (window.innerWidth <= 768) return;

            const rect = this.getBoundingClientRect();
            const cardX = e.clientX - rect.left;
            const cardY = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((centerY - cardY) / centerY) * 8;
            const rotateY = ((cardX - centerX) / centerX) * 8;

            this.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
        });

        card.addEventListener("mouseleave", function () {
            this.style.transform = "rotateX(0deg) rotateY(0deg) translateY(0)";
        });
    });

    const glowTargets = document.querySelectorAll(".row-section, .mini-card, .p-card, .capsule");

    glowTargets.forEach(target => {
        target.addEventListener("mousemove", function (e) {
            const rect = this.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;

            this.style.setProperty("--mx", `${x}%`);
            this.style.setProperty("--my", `${y}%`);
        });
    });

    const magneticCards = document.querySelectorAll(".magnetic-card");

    magneticCards.forEach(card => {
        card.addEventListener("mousemove", function (e) {
            if (window.innerWidth <= 768) return;

            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            this.style.transform = `translate(${x * 0.04}px, ${y * 0.04}px) translateY(-4px)`;
        });

        card.addEventListener("mouseleave", function () {
            this.style.transform = "translate(0, 0)";
        });
    });

    const dragScrollAreas = document.querySelectorAll(".drag-scroll");

    dragScrollAreas.forEach(area => {
        let isDown = false;
        let startX = 0;
        let scrollLeft = 0;

        area.addEventListener("mousedown", function (e) {
            isDown = true;
            area.classList.add("dragging");
            startX = e.pageX - area.offsetLeft;
            scrollLeft = area.scrollLeft;
        });

        area.addEventListener("mouseleave", function () {
            isDown = false;
            area.classList.remove("dragging");
        });

        area.addEventListener("mouseup", function () {
            isDown = false;
            area.classList.remove("dragging");
        });

        area.addEventListener("mousemove", function (e) {
            if (!isDown) return;

            e.preventDefault();

            const x = e.pageX - area.offsetLeft;
            const walk = (x - startX) * 1.4;

            area.scrollLeft = scrollLeft - walk;
        });
    });

    const form = document.querySelector(".clean-form");

    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();

            const button = form.querySelector(".btn-submit-form");

            if (!button) return;

            const oldText = button.innerText;

            button.innerText = "Pesan Terkirim ✓";
            button.style.transform = "scale(.98)";

            setTimeout(() => {
                button.innerText = oldText;
                button.style.transform = "";
                form.reset();
            }, 1600);
        });
    }

    const themeToggle = document.querySelector(".theme-toggle");
    const themeIcon = document.querySelector(".theme-toggle i");
    const savedTheme = localStorage.getItem("portfolio-theme");

    if (savedTheme === "light") {
        document.body.classList.add("light-mode");

        if (themeIcon) {
            themeIcon.classList.remove("fa-moon");
            themeIcon.classList.add("fa-sun");
        }
    }

    if (themeToggle) {
        themeToggle.addEventListener("click", function () {
            document.body.classList.toggle("light-mode");

            const isLight = document.body.classList.contains("light-mode");

            localStorage.setItem("portfolio-theme", isLight ? "light" : "dark");

            if (themeIcon) {
                themeIcon.classList.toggle("fa-moon", !isLight);
                themeIcon.classList.toggle("fa-sun", isLight);
            }
        });
    }
});
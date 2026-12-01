/**
 * Portofolio Web — Interaktivitas & Kontrol UI
 */
(function () {
    "use strict";

    const projects = Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : [];
    const config = window.PORTFOLIO_CONFIG || { email: "halo@aryapratama.dev" };

    // Elemen DOM utama
    const navbar = document.getElementById("navbar");
    const navToggle = document.getElementById("navToggle");
    const mobileMenu = document.getElementById("mobileMenu");
    const navLinks = document.querySelectorAll(".nav__link");
    const projectsGrid = document.getElementById("projectsGrid");
    const projectFilters = document.getElementById("projectFilters");
    const projectModal = document.getElementById("projectModal");
    const modalBody = document.getElementById("modalBody");
    const modalCloseBtn = document.getElementById("modalCloseBtn");
    const contactForm = document.getElementById("contactForm");
    const toastEl = document.getElementById("toast");
    const currentYearEl = document.getElementById("currentYear");

    let activeFilter = "all";
    let toastTimer = null;
    let lastFocusedTrigger = null;

    /**
     * Escape HTML sederhana untuk teks dinamis
     */
    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    /**
     * Tampilkan notifikasi toast singkat
     */
    function showToast(message) {
        if (!toastEl) return;
        toastEl.textContent = message;
        toastEl.hidden = false;

        if (toastTimer) {
            clearTimeout(toastTimer);
        }

        toastTimer = setTimeout(function () {
            toastEl.hidden = true;
        }, 3000);
    }

    /**
     * Salin alamat email ke clipboard dengan fallback aman
     */
    function copyEmail() {
        const email = config.email;
        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard
                .writeText(email)
                .then(function () {
                    showToast("Email disalin: " + email);
                })
                .catch(function () {
                    fallbackCopy(email);
                });
        } else {
            fallbackCopy(email);
        }
    }

    function fallbackCopy(text) {
        const helper = document.createElement("textarea");
        helper.value = text;
        helper.setAttribute("readonly", "");
        helper.style.position = "fixed";
        helper.style.opacity = "0";
        document.body.appendChild(helper);
        helper.select();
        try {
            document.execCommand("copy");
            showToast("Email disalin: " + text);
        } catch (_err) {
            showToast("Email: " + text);
        }
        document.body.removeChild(helper);
    }

    /**
     * Render kartu proyek sesuai filter kategori
     */
    function renderProjects(filter) {
        if (!projectsGrid) return;

        const filtered =
            filter === "all"
                ? projects
                : projects.filter(function (item) {
                    return item.category === filter;
                });

        if (filtered.length === 0) {
            projectsGrid.innerHTML =
                '<p style="grid-column: 1 / -1; color: var(--ink-secondary);">Belum ada proyek pada kategori ini.</p>';
            return;
        }

        projectsGrid.innerHTML = filtered
            .map(function (project) {
                const tagsHtml = project.stack
                    .map(function (tech) {
                        return "<span>" + escapeHtml(tech) + "</span>";
                    })
                    .join("");

                return (
                    '<article class="project-card">' +
                    '  <div class="project-card__thumb">' +
                    project.previewSvg +
                    '    <span class="project-card__category">' +
                    escapeHtml(project.categoryLabel) +
                    "</span>" +
                    "  </div>" +
                    '  <div class="project-card__body">' +
                    '    <h3 class="project-card__title">' +
                    escapeHtml(project.title) +
                    "</h3>" +
                    '    <p class="project-card__desc">' +
                    escapeHtml(project.shortDesc) +
                    "</p>" +
                    '    <div class="project-card__tags">' +
                    tagsHtml +
                    "</div>" +
                    '    <div class="project-card__footer">' +
                    '      <span class="project-card__metric">' +
                    escapeHtml(project.metric) +
                    "</span>" +
                    '      <button type="button" class="project-card__btn" data-project-id="' +
                    escapeHtml(project.id) +
                    '">Detail &rarr;</button>' +
                    "    </div>" +
                    "  </div>" +
                    "</article>"
                );
            })
            .join("");
    }

    /**
     * Buka modal detail studi kasus proyek
     */
    function openProjectModal(projectId, triggerEl) {
        if (!projectModal || !modalBody) return;
        const project = projects.find(function (item) {
            return item.id === projectId;
        });
        if (!project) return;

        lastFocusedTrigger = triggerEl || document.activeElement;

        const highlightsHtml = project.highlights
            .map(function (point) {
                return "<li>" + escapeHtml(point) + "</li>";
            })
            .join("");

        const stackHtml = project.stack
            .map(function (tech) {
                return "<span>" + escapeHtml(tech) + "</span>";
            })
            .join("");

        modalBody.innerHTML =
            '<div class="modal-project__thumb">' +
            project.previewSvg +
            "</div>" +
            '<span class="modal-project__eyebrow">' +
            escapeHtml(project.categoryLabel) +
            " · " +
            escapeHtml(project.metric) +
            "</span>" +
            '<h3 class="modal-project__title" id="modalTitle">' +
            escapeHtml(project.title) +
            "</h3>" +
            '<p class="modal-project__summary">' +
            escapeHtml(project.summary) +
            "</p>" +
            '<div class="project-card__tags" style="margin-top: 14px;">' +
            stackHtml +
            "</div>" +
            '<div class="modal-project__grid">' +
            '  <div class="modal-project__box">' +
            "    <h4>Tantangan</h4>" +
            "    <p>" +
            escapeHtml(project.challenge) +
            "</p>" +
            "  </div>" +
            '  <div class="modal-project__box">' +
            "    <h4>Solusi Teknis</h4>" +
            "    <p>" +
            escapeHtml(project.solution) +
            "</p>" +
            "  </div>" +
            "</div>" +
            '<div class="modal-project__highlights">' +
            "  <h4>Poin Implementasi Utama</h4>" +
            "  <ul>" +
            highlightsHtml +
            "</ul>" +
            "</div>" +
            '<div class="modal-project__actions">' +
            '  <a href="' +
            escapeHtml(project.demoUrl) +
            '" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--sm">Lihat Demo Langsung</a>' +
            '  <a href="' +
            escapeHtml(project.repoUrl) +
            '" target="_blank" rel="noopener noreferrer" class="btn btn--outline btn--sm">Lihat Kode (GitHub)</a>' +
            "</div>";

        projectModal.hidden = false;
        document.body.style.overflow = "hidden";

        if (modalCloseBtn) {
            modalCloseBtn.focus();
        }
    }

    /**
     * Tutup modal detail proyek
     */
    function closeProjectModal() {
        if (!projectModal || projectModal.hidden) return;
        projectModal.hidden = true;
        document.body.style.overflow = "";
        if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
            lastFocusedTrigger.focus();
        }
    }

    /**
     * Kontrol Menu Mobile
     */
    function toggleMobileMenu(forceClose) {
        if (!navToggle || !mobileMenu) return;
        const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
        const nextState = forceClose ? false : !isExpanded;
        navToggle.setAttribute("aria-expanded", String(nextState));
        mobileMenu.hidden = !nextState;
    }

    /**
     * Scroll Spy & Efek Navbar saat di-scroll
     */
    function handleScroll() {
        if (navbar) {
            navbar.classList.toggle("is-scrolled", window.scrollY > 12);
        }

        const scrollPosition = window.scrollY + 130;
        const sections = document.querySelectorAll("main section[id]");

        sections.forEach(function (sec) {
            const top = sec.offsetTop;
            const height = sec.offsetHeight;
            const id = sec.getAttribute("id");
            if (scrollPosition >= top && scrollPosition < top + height) {
                navLinks.forEach(function (link) {
                    const isMatch = link.getAttribute("href") === "#" + id;
                    link.classList.toggle("is-active", isMatch);
                });
            }
        });
    }

    /**
     * Animasi kemunculan elegan saat section masuk viewport
     */
    function initScrollReveal() {
        const revealEls = document.querySelectorAll(".reveal");
        if (!revealEls.length) return;

        if (!("IntersectionObserver" in window)) {
            revealEls.forEach(function (el) {
                el.classList.add("is-visible");
            });
            return;
        }

        const observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
        );

        revealEls.forEach(function (el) {
            observer.observe(el);
        });
    }

    /**
     * Validasi & simulasi kirim form kontak
     */
    function initContactForm() {
        if (!contactForm) return;

        const nameInput = document.getElementById("senderName");
        const emailInput = document.getElementById("senderEmail");
        const messageInput = document.getElementById("senderMessage");
        const nameError = document.getElementById("nameError");
        const emailError = document.getElementById("emailError");
        const messageError = document.getElementById("messageError");

        function setFieldError(input, errorEl, msg) {
            if (!input || !errorEl) return;
            errorEl.textContent = msg;
            input.classList.toggle("is-invalid", Boolean(msg));
        }

        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const nameVal = nameInput.value.trim();
            const emailVal = emailInput.value.trim();
            const messageVal = messageInput.value.trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            let hasError = false;

            if (nameVal.length < 2) {
                setFieldError(nameInput, nameError, "Mohon isi nama lengkap Anda (minimal 2 karakter).");
                hasError = true;
            } else {
                setFieldError(nameInput, nameError, "");
            }

            if (!emailRegex.test(emailVal)) {
                setFieldError(emailInput, emailError, "Mohon masukkan alamat email yang valid.");
                hasError = true;
            } else {
                setFieldError(emailInput, emailError, "");
            }

            if (messageVal.length < 10) {
                setFieldError(messageInput, messageError, "Pesan minimal 10 karakter agar kebutuhan Anda jelas.");
                hasError = true;
            } else {
                setFieldError(messageInput, messageError, "");
            }

            if (hasError) return;

            contactForm.reset();
            showToast("Terima kasih, " + nameVal + "! Pesan Anda berhasil tercatat.");
        });
    }

    // Event Listeners
    if (currentYearEl) {
        currentYearEl.textContent = String(new Date().getFullYear());
    }

    if (navToggle) {
        navToggle.addEventListener("click", function () {
            toggleMobileMenu(false);
        });
    }

    if (mobileMenu) {
        mobileMenu.addEventListener("click", function (event) {
            if (event.target.matches("a")) {
                toggleMobileMenu(true);
            }
        });
    }

    if (projectFilters) {
        projectFilters.addEventListener("click", function (event) {
            const btn = event.target.closest(".filter-btn");
            if (!btn) return;

            const filter = btn.getAttribute("data-filter") || "all";
            if (filter === activeFilter) return;
            activeFilter = filter;

            projectFilters.querySelectorAll(".filter-btn").forEach(function (item) {
                const isSelected = item === btn;
                item.classList.toggle("is-active", isSelected);
                item.setAttribute("aria-selected", String(isSelected));
            });

            renderProjects(activeFilter);
        });
    }

    if (projectsGrid) {
        projectsGrid.addEventListener("click", function (event) {
            const btn = event.target.closest("[data-project-id]");
            if (!btn) return;
            const projectId = btn.getAttribute("data-project-id");
            openProjectModal(projectId, btn);
        });
    }

    if (projectModal) {
        projectModal.addEventListener("click", function (event) {
            if (event.target.hasAttribute("data-close-modal")) {
                closeProjectModal();
            }
        });
    }

    if (modalCloseBtn) {
        modalCloseBtn.addEventListener("click", closeProjectModal);
    }

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeProjectModal();
            toggleMobileMenu(true);
        }
    });

    const copyHeroBtn = document.getElementById("copyEmailHero");
    const copyContactBtn = document.getElementById("copyEmailContact");
    if (copyHeroBtn) copyHeroBtn.addEventListener("click", copyEmail);
    if (copyContactBtn) copyContactBtn.addEventListener("click", copyEmail);

    window.addEventListener("scroll", handleScroll, { passive: true });

    // Inisialisasi awal
    renderProjects("all");
    handleScroll();
    initScrollReveal();
    initContactForm();
})();

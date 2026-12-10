// 1. Animated Hero Role Typing Loop
const heroRoles = [
    "Java Developer • Spring Boot • REST APIs",
    "Backend Engineer • JPA / Hibernate • MySQL",
    "Full-Stack Web & API Developer"
];

let hRoleIdx = 0;
let hCharIdx = 0;
let hDeleting = false;
const heroTypingEl = document.getElementById("heroTyping");

function runHeroTyping() {
    if (!heroTypingEl) return;
    const currentText = heroRoles[hRoleIdx];

    if (hDeleting) {
        heroTypingEl.textContent = currentText.substring(0, hCharIdx - 1);
        hCharIdx--;
    } else {
        heroTypingEl.textContent = currentText.substring(0, hCharIdx + 1);
        hCharIdx++;
    }

    let delay = hDeleting ? 40 : 85;

    if (!hDeleting && hCharIdx === currentText.length) {
        delay = 2000;
        hDeleting = true;
    } else if (hDeleting && hCharIdx === 0) {
        hDeleting = false;
        hRoleIdx = (hRoleIdx + 1) % heroRoles.length;
        delay = 350;
    }

    setTimeout(runHeroTyping, delay);
}

// 2. 3D Interactive Tilt Effect on Cards
document.querySelectorAll(".tilt-card").forEach(card => {
    card.addEventListener("mousemove", e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -6;
        const rotateY = ((x - centerX) / centerX) * 6;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.01, 1.01, 1.01)`;
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
    });
});

// 4. Mobile Navigation Toggle
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");

hamburger.addEventListener("click", () => navMenu.classList.toggle("open"));
document.querySelectorAll(".nav-menu a").forEach(link => {
    link.addEventListener("click", () => navMenu.classList.remove("open"));
});

// 5. Skill Category Filter
const filterButtons = document.querySelectorAll(".filter-btn");
const skillGroups = document.querySelectorAll(".skill-group");

filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        filterButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const category = btn.dataset.filter;
        skillGroups.forEach(group => {
            if (category === "all" || group.dataset.category === category) {
                group.classList.remove("hidden");
            } else {
                group.classList.add("hidden");
            }
        });
    });
});

// 6. Certificate View Modal with Source & Verify Link
const certModal = document.getElementById("certModal");
const certPreviewArea = document.getElementById("certPreviewArea");
const certOpenNewTab = document.getElementById("certOpenNewTab");
const certModalVerifyBtn = document.getElementById("certModalVerifyBtn");

document.querySelectorAll(".btn-cert-view").forEach(btn => {
    btn.addEventListener("click", () => {
        const title = btn.dataset.title;
        const issuer = btn.dataset.issuer;
        const credId = btn.dataset.credId || "Verified";
        const verifyUrl = btn.dataset.verifyUrl;
        const file = btn.dataset.file;

        document.getElementById("certTitle").textContent = title;
        document.getElementById("certIssuer").textContent = issuer;
        document.getElementById("certModalId").textContent = credId;
        certOpenNewTab.href = file;

        if (verifyUrl && verifyUrl !== "#") {
            certModalVerifyBtn.href = verifyUrl;
            certModalVerifyBtn.style.display = "inline-flex";
        } else {
            certModalVerifyBtn.style.display = "none";
        }

        if (file.toLowerCase().endsWith(".pdf")) {
            certPreviewArea.innerHTML = `<iframe src="${file}" title="${title}"></iframe>`;
        } else {
            certPreviewArea.innerHTML = `
                <img src="${file}" alt="${title}"
                     onerror="this.parentElement.innerHTML='<div class=\\'cert-fallback\\'><i class=\\'fas fa-award\\'></i><p><strong>${title}</strong> (${issuer})</p><small>Upload certificate file at <code>${file}</code> to preview here.</small></div>'">
            `;
        }

        certModal.classList.add("open");
    });
});

document.getElementById("closeCertModal").addEventListener("click", () => certModal.classList.remove("open"));
certModal.addEventListener("click", e => {
    if (e.target === certModal) certModal.classList.remove("open");
});

// 7. Project Architecture Modal
const projectData = {
    skillhire: {
        tag: "SPRING BOOT BACKEND PLATFORM",
        title: "Skillhire – Micro Freelancer Matching Engine",
        desc: "A backend-driven web platform built with Java and Spring Boot to match freelancers with short-term micro-projects based on skill compatibility, experience level, and project scope.",
        points: [
            "Designed RESTful endpoints for freelancer onboarding, skill tagging, and project creation.",
            "Implemented Spring Data JPA and Hibernate entity relationships backed by MySQL.",
            "Built skill-based matching queries to rank and surface relevant micro-projects efficiently.",
            "Tested API contracts and edge cases systematically via Postman."
        ]
    },
    tracechain: {
        tag: "SUPPLY CHAIN & SMART QR",
        title: "Tracechain – Transparent Supply Chain Management",
        desc: "A supply chain traceability application developed using Spring Boot and MySQL that uses Smart QR codes to log and verify product movement across manufacturing and distribution stages.",
        points: [
            "Created REST APIs to record supply chain checkpoints and custody transfers.",
            "Integrated Smart QR verification so end-users and auditors can validate product origin.",
            "Structured normalized MySQL schemas using JPA/Hibernate for auditability and data integrity."
        ]
    }
};

const projectModal = document.getElementById("projectModal");
document.querySelectorAll(".view-details").forEach(btn => {
    btn.addEventListener("click", () => {
        const info = projectData[btn.dataset.project];
        if (!info) return;

        document.getElementById("modalTag").textContent = info.tag;
        document.getElementById("modalTitle").textContent = info.title;
        document.getElementById("modalDesc").textContent = info.desc;
        document.getElementById("modalPoints").innerHTML = info.points.map(p => `<li>${p}</li>`).join("");
        projectModal.classList.add("open");
    });
});

document.getElementById("closeModal").addEventListener("click", () => projectModal.classList.remove("open"));
projectModal.addEventListener("click", e => {
    if (e.target === projectModal) projectModal.classList.remove("open");
});

// 8. Copy Email & Gmail Web Compose Contact Form
const copyEmailBtn = document.getElementById("copyEmail");
function copyPortfolioEmail() {
    return navigator.clipboard.writeText("aravinths2106@gmail.com").then(() => {
        if (copyEmailBtn) {
            copyEmailBtn.innerHTML = '<i class="fas fa-check"></i>';
            setTimeout(() => {
                copyEmailBtn.innerHTML = '<i class="fas fa-copy"></i>';
            }, 2000);
        }
    });
}

copyEmailBtn.addEventListener("click", copyPortfolioEmail);

const contactForm = document.getElementById("contactForm");
let lastComposedMessage = "";

function showComposeBanner() {
    let banner = document.getElementById("composeBanner");
    if (!banner) {
        banner = document.createElement("div");
        banner.id = "composeBanner";
        banner.className = "compose-banner";
        banner.setAttribute("role", "status");
        banner.setAttribute("aria-live", "polite");
        banner.innerHTML = `
            <span class="compose-banner-text">
                <i class="fas fa-circle-check"></i> Gmail compose opened in a new tab.
            </span>
            <button type="button" class="copy-msg-btn" id="copyComposedMsgBtn">
                <i class="fas fa-copy"></i> Copy Message
            </button>
        `;
        contactForm.appendChild(banner);

        const copyMsgBtn = document.getElementById("copyComposedMsgBtn");
        copyMsgBtn.addEventListener("click", () => {
            if (!lastComposedMessage) return;
            navigator.clipboard.writeText(lastComposedMessage).then(() => {
                copyMsgBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
                setTimeout(() => {
                    copyMsgBtn.innerHTML = '<i class="fas fa-copy"></i> Copy Message';
                }, 2000);
            });
        });
    }
}

contactForm.addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("senderName").value.trim();
    const email = document.getElementById("senderEmail").value.trim();
    const msg = document.getElementById("message").value.trim();

    if (!name || !email || !msg) return;

    const rawSubject = `Opportunity / Inquiry from ${name}`;
    const rawBody = `From: ${name} (${email})\n\n${msg}`;
    lastComposedMessage = `To: aravinths2106@gmail.com\nSubject: ${rawSubject}\n\n${rawBody}`;

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=aravinths2106@gmail.com&su=${encodeURIComponent(rawSubject)}&body=${encodeURIComponent(rawBody)}`;
    window.open(gmailUrl, "_blank", "noopener,noreferrer");

    showComposeBanner();
    contactForm.reset();
});

document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
        if (projectModal.classList.contains("open")) {
            projectModal.classList.remove("open");
        } else if (certModal.classList.contains("open")) {
            certModal.classList.remove("open");
        }
    }
});

// 9. Smooth Scroll-Reveal Observer & Hero Typing Init
document.addEventListener("DOMContentLoaded", () => {
    runHeroTyping();

    const revealGroups = [
        "#experience .section-header, #experience .experience-card",
        "#projects .section-header, #projects .project-card",
        "#skills .section-header, #skills .filter-bar, #skills .skill-group",
        "#credentials .section-header, #credentials .edu-box, #credentials .cert-card-item",
        "#contact .section-header, #contact .contact-row, #contact .contact-form"
    ];

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-revealed");
                setTimeout(() => {
                    entry.target.style.removeProperty("--reveal-delay");
                }, 900);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
    });

    revealGroups.forEach(selector => {
        const elements = document.querySelectorAll(selector);
        elements.forEach((el, index) => {
            el.classList.add("scroll-reveal");
            el.style.setProperty("--reveal-delay", `${Math.min(index * 90, 450)}ms`);
            revealObserver.observe(el);
        });
    });
});
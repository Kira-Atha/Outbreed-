"use strict";

document.documentElement.classList.add("js");

const header = document.querySelector("[data-header]");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = [...document.querySelectorAll(".site-nav a")];
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const updateHeader = () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 24);
};

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

navToggle?.addEventListener("click", () => {
    const isOpen = header.classList.toggle("nav-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        header?.classList.remove("nav-open");
        navToggle?.setAttribute("aria-expanded", "false");
    });
});

document.querySelectorAll("[data-media] img[data-source]").forEach((image) => {
    const container = image.closest("[data-media]");
    image.addEventListener("load", () => container.classList.add("is-loaded"));
    image.addEventListener("error", () => {
        container.classList.remove("is-loaded");
        image.removeAttribute("src");
    });
    image.src = image.dataset.source;
});

document.querySelectorAll("[data-specimens]").forEach((specimens) => {
    const card = specimens.closest(".family-card");
    const preview = card.querySelector("[data-media]");
    const image = preview.querySelector("img");
    const family = card.querySelector("h3").textContent;
    let selected = specimens.querySelector('[aria-pressed="true"]');

    specimens.querySelectorAll("button[data-specimen-image]").forEach((button) => {
        button.addEventListener("click", () => {
            if (button === selected && image.hasAttribute("src")) return;

            selected.setAttribute("aria-pressed", "false");
            button.setAttribute("aria-pressed", "true");
            selected = button;

            image.alt = `${button.textContent} en mouvement, famille ${family}`;
            preview.classList.remove("is-loaded");
            image.src = button.dataset.specimenImage;
        });
    });
});

document.querySelectorAll(".faction-list__item").forEach((faction) => {
    faction.addEventListener("toggle", () => {
        if (faction.open) {
            faction.scrollIntoView({ block: "start", behavior: "instant" });
        }
    });
});

document.querySelectorAll("[data-year]").forEach((node) => {
    node.textContent = String(new Date().getFullYear());
});

const revealTargets = [...document.querySelectorAll("[data-reveal]")];
if (reducedMotion || !("IntersectionObserver" in window)) {
    revealTargets.forEach((target) => target.classList.add("is-visible"));
} else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.12, rootMargin: "0px 0px -6%" });

    revealTargets.forEach((target) => revealObserver.observe(target));
}

const observedSections = [...document.querySelectorAll("main section[id]")];
if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            navLinks.forEach((link) => {
                link.classList.toggle("is-active", link.hash === `#${entry.target.id}`);
            });
        });
    }, { rootMargin: "-35% 0px -55%", threshold: 0 });

    observedSections.forEach((section) => sectionObserver.observe(section));
}

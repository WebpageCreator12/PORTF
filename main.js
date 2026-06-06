/* =====================================================
   PREMIUM PORTFOLIO WEBSITE
   MAIN JAVASCRIPT
===================================================== */

"use strict";

/* =====================================================
   DOM ELEMENTS
===================================================== */

const body = document.body;

const header =
    document.getElementById("header");

const menuToggle =
    document.getElementById("menu-toggle");

const navMenu =
    document.getElementById("nav-menu");

const navLinks =
    document.querySelectorAll(".nav-link");

const themeToggle =
    document.getElementById("theme-toggle");

const backToTop =
    document.getElementById("backToTop");

const preloader =
    document.getElementById("preloader");

/* =====================================================
   PRELOADER
===================================================== */

window.addEventListener("load", () => {

    if (!preloader) return;

    setTimeout(() => {

        preloader.style.opacity = "0";

        preloader.style.visibility =
            "hidden";

        preloader.style.pointerEvents =
            "none";

        setTimeout(() => {

            preloader.remove();

        }, 600);

    }, 500);

});

/* =====================================================
   MOBILE MENU
===================================================== */

if (menuToggle && navMenu) {

    menuToggle.addEventListener(
        "click",
        () => {

            navMenu.classList.toggle(
                "show-menu"
            );

            const icon =
                menuToggle.querySelector("i");

            if (!icon) return;

            if (
                navMenu.classList.contains(
                    "show-menu"
                )
            ) {

                icon.classList.remove(
                    "ri-menu-line"
                );

                icon.classList.add(
                    "ri-close-line"
                );

            } else {

                icon.classList.remove(
                    "ri-close-line"
                );

                icon.classList.add(
                    "ri-menu-line"
                );
            }
        }
    );
}

/* =====================================================
   CLOSE MENU AFTER CLICK
===================================================== */

navLinks.forEach(link => {

    link.addEventListener(
        "click",
        () => {

            navMenu?.classList.remove(
                "show-menu"
            );

            const icon =
                menuToggle?.querySelector("i");

            if (icon) {

                icon.classList.remove(
                    "ri-close-line"
                );

                icon.classList.add(
                    "ri-menu-line"
                );
            }
        }
    );

});

/* =====================================================
   STICKY HEADER
===================================================== */

const stickyHeader = () => {

    if (!header) return;

    if (window.scrollY > 80) {

        header.classList.add(
            "scroll-header"
        );

    } else {

        header.classList.remove(
            "scroll-header"
        );
    }
};

window.addEventListener(
    "scroll",
    stickyHeader
);

/* =====================================================
   DARK / LIGHT THEME
===================================================== */

const THEME_KEY =
    "ved-portfolio-theme";

const applyTheme = theme => {

    const icon =
        themeToggle?.querySelector("i");

    if (theme === "light") {

        body.classList.add(
            "light-theme"
        );

        if (icon) {

            icon.classList.remove(
                "ri-moon-line"
            );

            icon.classList.add(
                "ri-sun-line"
            );
        }

    } else {

        body.classList.remove(
            "light-theme"
        );

        if (icon) {

            icon.classList.remove(
                "ri-sun-line"
            );

            icon.classList.add(
                "ri-moon-line"
            );
        }
    }
};

const savedTheme =
    localStorage.getItem(THEME_KEY);

if (savedTheme) {

    applyTheme(savedTheme);

} else {

    applyTheme("dark");
}

themeToggle?.addEventListener(
    "click",
    () => {

        const isLight =
            body.classList.contains(
                "light-theme"
            );

        const newTheme =
            isLight ? "dark" : "light";

        applyTheme(newTheme);

        localStorage.setItem(
            THEME_KEY,
            newTheme
        );
    }
);

/* =====================================================
   ACTIVE NAVIGATION
===================================================== */

const sections =
    document.querySelectorAll("section[id]");

const updateActiveNav = () => {

    const scrollY =
        window.pageYOffset;

    sections.forEach(section => {

        const sectionHeight =
            section.offsetHeight;

        const sectionTop =
            section.offsetTop - 120;

        const sectionId =
            section.getAttribute("id");

        const link =
            document.querySelector(
                `.nav-menu a[href*="${sectionId}"]`
            );

        if (!link) return;

        if (
            scrollY > sectionTop &&
            scrollY <=
                sectionTop +
                    sectionHeight
        ) {

            link.classList.add(
                "active"
            );

        } else {

            link.classList.remove(
                "active"
            );
        }
    });
};

window.addEventListener(
    "scroll",
    updateActiveNav
);

/* =====================================================
   SCROLL REVEAL
===================================================== */

const revealElements =
    document.querySelectorAll(
        ".reveal, .reveal-left, .reveal-right"
    );

const revealOnScroll = () => {

    const trigger =
        window.innerHeight * 0.85;

    revealElements.forEach(el => {

        const top =
            el.getBoundingClientRect().top;

        if (top < trigger) {

            el.classList.add(
                "active"
            );
        }
    });
};

window.addEventListener(
    "scroll",
    revealOnScroll
);

window.addEventListener(
    "load",
    revealOnScroll
);

/* =====================================================
   COUNTERS
===================================================== */

const counters =
    document.querySelectorAll(
        ".counter"
    );

let countersStarted = false;

const animateCounters = () => {

    if (countersStarted) return;

    const triggerPoint =
        window.innerHeight * 0.9;

    counters.forEach(counter => {

        const top =
            counter.getBoundingClientRect()
                .top;

        if (top < triggerPoint) {

            countersStarted = true;

            counters.forEach(item => {

                const target =
                    Number(
                        item.dataset.target
                    );

                let current = 0;

                const increment =
                    target / 100;

                item.classList.add(
                    "animate"
                );

                const update =
                    () => {

                        current +=
                            increment;

                        if (
                            current >= target
                        ) {

                            item.textContent =
                                target +
                                "+";

                        } else {

                            item.textContent =
                                Math.floor(
                                    current
                                );

                            requestAnimationFrame(
                                update
                            );
                        }
                    };

                update();
            });
        }
    });
};

window.addEventListener(
    "scroll",
    animateCounters
);

window.addEventListener(
    "load",
    animateCounters
);

/* =====================================================
   PORTFOLIO FILTER
===================================================== */

const filterButtons =
    document.querySelectorAll(
        ".filter-btn"
    );

const portfolioItems =
    document.querySelectorAll(
        ".portfolio-item"
    );

filterButtons.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            filterButtons.forEach(btn =>
                btn.classList.remove(
                    "active"
                )
            );

            button.classList.add(
                "active"
            );

            const filter =
                button.dataset.filter;

            portfolioItems.forEach(
                item => {

                    if (
                        filter === "all"
                    ) {

                        item.style.display =
                            "block";

                        setTimeout(() => {

                            item.style.opacity =
                                "1";

                        }, 50);

                    } else {

                        if (
                            item.classList.contains(
                                filter
                            )
                        ) {

                            item.style.display =
                                "block";

                            setTimeout(
                                () => {

                                    item.style.opacity =
                                        "1";
                                },
                                50
                            );

                        } else {

                            item.style.opacity =
                                "0";

                            setTimeout(
                                () => {

                                    item.style.display =
                                        "none";
                                },
                                300
                            );
                        }
                    }
                }
            );
        }
    );
});

/* =====================================================
   FAQ ACCORDION
===================================================== */

const faqItems =
    document.querySelectorAll(
        ".faq-item"
    );

faqItems.forEach(item => {

    const question =
        item.querySelector(
            ".faq-question"
        );

    question?.addEventListener(
        "click",
        () => {

            faqItems.forEach(faq => {

                if (faq !== item) {

                    faq.classList.remove(
                        "active"
                    );
                }
            });

            item.classList.toggle(
                "active"
            );
        }
    );
});

/* =====================================================
   BACK TO TOP
===================================================== */

const toggleBackToTop = () => {

    if (!backToTop) return;

    if (window.scrollY > 500) {

        backToTop.classList.add(
            "show"
        );

    } else {

        backToTop.classList.remove(
            "show"
        );
    }
};

window.addEventListener(
    "scroll",
    toggleBackToTop
);

backToTop?.addEventListener(
    "click",
    () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"
        });
    }
);

/* =====================================================
   SMOOTH SCROLL LINKS
===================================================== */

document
    .querySelectorAll(
        'a[href^="#"]'
    )
    .forEach(anchor => {

        anchor.addEventListener(
            "click",
            e => {

                const targetId =
                    anchor.getAttribute(
                        "href"
                    );

                if (
                    !targetId ||
                    targetId === "#"
                )
                    return;

                const target =
                    document.querySelector(
                        targetId
                    );

                if (!target) return;

                e.preventDefault();

                window.scrollTo({

                    top:
                        target.offsetTop -
                        80,

                    behavior:
                        "smooth"
                });
            }
        );
    });

/* =====================================================
   CONTACT FORM
===================================================== */

const contactForm =
    document.querySelector(
        ".contact-form"
    );

contactForm?.addEventListener(
    "submit",
    e => {

        e.preventDefault();

        const button =
            contactForm.querySelector(
                "button"
            );

        if (!button) return;

        const originalText =
            button.textContent;

        button.textContent =
            "Sending...";

        button.disabled = true;

        setTimeout(() => {

            alert(
                "Thank you! Your message has been submitted."
            );

            contactForm.reset();

            button.textContent =
                originalText;

            button.disabled =
                false;

        }, 1200);
    }
);

/* =====================================================
   PARALLAX EFFECT
===================================================== */

const heroImage =
    document.querySelector(
        ".hero-image-wrapper"
    );

window.addEventListener(
    "scroll",
    () => {

        if (!heroImage) return;

        const y =
            window.scrollY * 0.05;

        heroImage.style.transform =
            `translateY(${y}px)`;
    }
);

/* =====================================================
   PERFORMANCE
===================================================== */

let resizeTimeout;

window.addEventListener(
    "resize",
    () => {

        clearTimeout(
            resizeTimeout
        );

        resizeTimeout =
            setTimeout(() => {

                revealOnScroll();
                updateActiveNav();

            }, 150);
    }
);

/* =====================================================
   INITIALIZE
===================================================== */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        stickyHeader();

        revealOnScroll();

        updateActiveNav();

        toggleBackToTop();

        animateCounters();
    }
);

/* =====================================================
   END
===================================================== */
// =======================================
// PREMIUM LOADER
// =======================================

window.addEventListener("load", () => {

    const loader = document.querySelector(".loader");

    setTimeout(() => {

        loader.classList.add("hide");

    }, 1500);

});


// =======================================
// MOBILE MENU TOGGLE
// =======================================

const hamburger = document.querySelector(".hamburger");
const mobileMenu = document.querySelector(".mobile-menu");

if (hamburger) {

    hamburger.addEventListener("click", () => {

        hamburger.classList.toggle("active");
        mobileMenu.classList.toggle("active");

    });

}


// =======================================
// CLOSE MOBILE MENU WHEN LINK CLICKED
// =======================================

const mobileLinks = document.querySelectorAll(".mobile-menu a");

mobileLinks.forEach(link => {

    link.addEventListener("click", () => {

        hamburger.classList.remove("active");
        mobileMenu.classList.remove("active");

    });

});


// =======================================
// PREMIUM NAVBAR ON SCROLL
// =======================================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        navbar.style.background =
            "rgba(7,21,47,.92)";

        navbar.style.boxShadow =
            "0 15px 50px rgba(0,0,0,.2)";

    }

    else {

        navbar.style.background =
            "rgba(7,21,47,.75)";

        navbar.style.boxShadow =
            "0 15px 50px rgba(0,0,0,.15)";

    }

});


// =======================================
// SCROLL REVEAL ANIMATION
// =======================================

const revealElements =
    document.querySelectorAll(".reveal");

const observer =
    new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("active");

            }

        });

    }, {

        threshold: 0.2

    });

revealElements.forEach(item => {

    observer.observe(item);

});


// =======================================
// ACTIVE NAV LINK
// =======================================

const currentPage =
    window.location.pathname.split("/").pop();

const navLinks =
    document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {

    if (link.getAttribute("href") === currentPage) {

        link.classList.add("active");

    }

});


// =======================================
// SMOOTH SCROLL
// =======================================

document.querySelectorAll('a[href^="#"]')
.forEach(anchor => {

    anchor.addEventListener("click", function(e) {

        e.preventDefault();

        const target =
            document.querySelector(
                this.getAttribute("href")
            );

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});


// =======================================
// HERO PARALLAX EFFECT
// =======================================




// =======================================
// FLOATING CARDS MOUSE PARALLAX
// =======================================

const cards =
    document.querySelectorAll(".floating-card");

document.addEventListener("mousemove", (e) => {

    cards.forEach((card, index) => {

        let speed = (index + 1) * 0.02;

        let x =
            (window.innerWidth - e.pageX * speed) / 100;

        let y =
            (window.innerHeight - e.pageY * speed) / 100;

        card.style.transform =
            `translate(${x}px, ${y}px)`;

    });

});
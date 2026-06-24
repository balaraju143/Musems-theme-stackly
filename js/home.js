// ======================================
// HERO STATISTICS COUNTER
// ======================================

const counters = document.querySelectorAll(".stat-box h3");

const startCounter = (counter) => {

    const originalText = counter.innerText;

    const target = parseInt(
        originalText.replace(/[^0-9]/g, "")
    );

    let current = 0;
    let increment = target / 100;

    const updateCounter = () => {

        current += increment;

        if (current < target) {

            if (originalText.includes("K")) {

                counter.innerText =
                    Math.floor(current) + "K+";

            }

            else if (originalText.includes("M")) {

                counter.innerText =
                    (current / 100).toFixed(1) + "M+";

            }

            else {

                counter.innerText =
                    Math.floor(current) + "+";

            }

            requestAnimationFrame(updateCounter);

        }

        else {

            counter.innerText = originalText;

        }

    };

    updateCounter();
};


// ======================================
// TRIGGER COUNTERS WHEN VISIBLE
// ======================================

const statsSection = document.querySelector(".hero-stats");

if (statsSection) {

    const observer = new IntersectionObserver(

        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    counters.forEach(counter => {

                        if (!counter.classList.contains("counted")) {

                            counter.classList.add("counted");

                            startCounter(counter);

                        }

                    });

                }

            });

        },

        {
            threshold: 0.4
        }

    );

    observer.observe(statsSection);

}






// ======================================
// CINEMATIC VIDEO SPEED
// ======================================

const heroVideo = document.querySelector(".hero-video");

if (heroVideo) {

    heroVideo.playbackRate = 0.7;

}


// ======================================
// MAGNETIC BUTTON EFFECT
// ======================================

const buttons = document.querySelectorAll(
    ".btn, .hero-outline-btn"
);

buttons.forEach(button => {

    button.addEventListener("mousemove", (e) => {

        const rect = button.getBoundingClientRect();

        const x =
            e.clientX - rect.left - rect.width / 2;

        const y =
            e.clientY - rect.top - rect.height / 2;

        button.style.transform =
            `translate(${x * 0.12}px, ${y * 0.12}px)`;

    });

    button.addEventListener("mouseleave", () => {

        button.style.transform = "translate(0,0)";

    });

});



// ======================================
// SCROLL REVEAL ANIMATION
// ======================================
const revealItems = document.querySelectorAll(
    '.reveal-left, .reveal-right'
);

const revealObserver = new IntersectionObserver(

    (entries) => {

        entries.forEach(entry => {

            if(entry.isIntersecting){

                entry.target.classList.add('active');

            }

        });

    },

    {
        threshold: 0.2
    }

);

revealItems.forEach(item => {

    revealObserver.observe(item);

});

// ======================================
// PARALLAX IMAGE EFFECT
// ======================================



// ======================================
// IMAGE HOVER TILT EFFECT
// ======================================

const images =
document.querySelectorAll('.curator-images img');

images.forEach(image => {

    image.addEventListener('mousemove', (e) => {

        const rect = image.getBoundingClientRect();

        const x =
        e.clientX - rect.left;

        const y =
        e.clientY - rect.top;

        const rotateY =
        ((x / rect.width) - 0.5) * 10;

        const rotateX =
        ((y / rect.height) - 0.5) * -10;

        image.style.transform =
        `perspective(1000px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        scale(1.03)`;

    });

    image.addEventListener('mouseleave', () => {

        image.style.transform =
        'perspective(1000px) rotateX(0) rotateY(0) scale(1)';

    });

});






/* ===================================
    MASTERPIECE REVEAL ANIMATION
=================================== */

const masterpieceItems = document.querySelectorAll(
    '.reveal-left, .reveal-right'
);

const masterpieceObserver = new IntersectionObserver(

    (entries) => {

        entries.forEach(entry => {

            if(entry.isIntersecting){

                entry.target.classList.add('active');

            }

        });

    },

    {
        threshold: 0.2
    }

);

masterpieceItems.forEach(item => {

    masterpieceObserver.observe(item);

});



/* ===================================
      HIGHLIGHT CARD ANIMATION
=================================== */

const highlightCards =
document.querySelectorAll('.highlight-item');

highlightCards.forEach(card => {

    card.addEventListener('mouseenter', () => {

        card.style.transform =
        'translateY(-12px) scale(1.05)';

    });

    card.addEventListener('mouseleave', () => {

        card.style.transform =
        'translateY(0) scale(1)';

    });

});


/* ===================================
      ARTWORK CARD MOUSE MOVE
=================================== */

const artworkCard =
document.querySelector('.artwork-card');

if(artworkCard){

    artworkCard.addEventListener('mousemove', (e) => {

        const rect =
        artworkCard.getBoundingClientRect();

        const x =
        e.clientX - rect.left;

        const y =
        e.clientY - rect.top;

        const rotateY =
        ((x / rect.width) - 0.5) * 10;

        const rotateX =
        ((y / rect.height) - 0.5) * -10;

        artworkCard.style.transform =
        `perspective(1000px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)`;

    });

    artworkCard.addEventListener('mouseleave', () => {

        artworkCard.style.transform =
        'perspective(1000px) rotateX(0) rotateY(0)';

    });

}


/* ===================================
      COLLECTION CARD STAGGER EFFECT
=================================== */

const collectionCards =
document.querySelectorAll('.collection-card');

const collectionObserver =
new IntersectionObserver((entries)=>{

    entries.forEach((entry,index)=>{

        if(entry.isIntersecting){

            setTimeout(()=>{

                entry.target.style.opacity='1';

                entry.target.style.transform='translateY(0)';

            },index * 250);

        }

    });

},{threshold:0.2});

collectionCards.forEach(card=>{

    card.style.opacity='0';

    card.style.transform='translateY(100px)';

    card.style.transition='1s cubic-bezier(0.25,1,0.5,1)';

    collectionObserver.observe(card);

});


/* ===================================
      TIMELINE STAGGER ANIMATION
=================================== */
/* ===================================
      TIMELINE STAGGER ANIMATION
=================================== */

const timelineCards =
document.querySelectorAll('.timeline-card');

const timelineObserver =
new IntersectionObserver((entries)=>{

    entries.forEach((entry,index)=>{

        if(entry.isIntersecting){

            setTimeout(()=>{

                entry.target.style.opacity='1';

                entry.target.style.transform='translateY(0)';

            },index * 300);

        }

    });

},{threshold:0.2});

timelineCards.forEach(card=>{

    card.style.opacity='0';

    card.style.transform='translateY(100px)';

    card.style.transition='1s cubic-bezier(0.25,1,0.5,1)';

    timelineObserver.observe(card);

});


/* ===================================
      GALLERY REVEAL ANIMATION
=================================== */

const galleryItems =
document.querySelectorAll('.gallery-item');

const galleryObserver =
new IntersectionObserver((entries) => {

    entries.forEach((entry, index) => {

        if (entry.isIntersecting) {

            setTimeout(() => {

                entry.target.classList.add('show');

            }, index * 200);

        }

    });

}, {
    threshold: 0.2
});

galleryItems.forEach(item => {

    galleryObserver.observe(item);

});


/* ===================================
      GALLERY MOUSE EFFECT
=================================== */

galleryItems.forEach(item => {

    item.addEventListener('mousemove', (e) => {

        const rect = item.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        item.style.transform =
        `perspective(1000px)
         rotateX(${-(y - rect.height/2)/30}deg)
         rotateY(${(x - rect.width/2)/30}deg)
         scale(1.03)`;

    });

    item.addEventListener('mouseleave', () => {

        item.style.transform = '';

    });

});


/* ===================================
      TESTIMONIAL CARD ANIMATION
=================================== */

const testimonialCards =
document.querySelectorAll('.testimonial-card');

const testimonialObserver =
new IntersectionObserver((entries) => {

    entries.forEach((entry, index) => {

        if (entry.isIntersecting) {

            setTimeout(() => {

                entry.target.classList.add('show');

            }, index * 200);

        }

    });

}, {
    threshold: 0.2
});

testimonialCards.forEach(card => {

    testimonialObserver.observe(card);

});


/* ===================================
      MEMBERSHIP SECTION ANIMATION
=================================== */

const membershipBox =
document.querySelector('.membership-box');

const membershipObserver =
new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add('active');

        }

    });

}, {
    threshold: 0.3
});

if (membershipBox) {

    membershipObserver.observe(membershipBox);

}


/* ===================================
      MEMBERSHIP FORM VALIDATION
=================================== */
const membershipForm =
document.querySelector('.membership-form');

const emailInput =
document.getElementById('memberEmail');

const errorMsg =
document.querySelector('.email-error');

membershipForm.addEventListener('submit', (e) => {

    e.preventDefault();

    const email = emailInput.value.trim();

    const emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(email === ''){

        errorMsg.textContent =
        'Please enter your email address';

        return;
    }

    if(!emailPattern.test(email)){

        errorMsg.textContent =
        'Please enter a valid email address';

        return;
    }

    errorMsg.style.color = '#22c55e';

    errorMsg.textContent =
    'Successfully joined the membership!';

    membershipForm.reset();

});
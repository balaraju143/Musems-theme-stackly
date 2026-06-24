/* ===================================
      SCROLL REVEAL ANIMATION
=================================== */

const revealItems = document.querySelectorAll(
'.ticket-card, .benefit-card, .step-box, .booking-cta'
);

const observer2 = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.classList.add('show');
        }

    });

}, {
    threshold:0.2
});

revealItems.forEach(item => {

    observer.observe(item);

});


/* ===================================
      HERO PARALLAX EFFECT
=================================== */

const heroSection =
document.querySelector('.tickets-hero');

window.addEventListener('scroll', () => {

    if(heroSection){

        let offset = window.pageYOffset;

        heroSection.style.backgroundPositionY =
        offset * 0.5 + 'px';
    }

});


/* ===================================
      AUTO TESTIMONIAL SLIDER
=================================== */

const testimonials =
document.querySelectorAll('.testimonial');

let currentTestimonial = 0;

function showTestimonials(){

    testimonials.forEach(item => {

        item.classList.remove('active');

    });

    currentTestimonial++;

    if(currentTestimonial >= testimonials.length){

        currentTestimonial = 0;
    }

    testimonials[currentTestimonial]
    .classList.add('active');
}

if(testimonials.length > 0){

    testimonials[0].classList.add('active');

    setInterval(showTestimonials, 4000);
}


/* ===================================
      BENEFIT CARD 3D EFFECT
=================================== */

const benefitCards =
document.querySelectorAll('.benefit-card');

benefitCards.forEach(card => {

    card.addEventListener('mousemove', (e) => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.transform =
        `perspective(1000px)
         rotateX(${-(y - rect.height / 2) / 15}deg)
         rotateY(${(x - rect.width / 2) / 15}deg)`;
    });

    card.addEventListener('mouseleave', () => {

        card.style.transform = '';
    });

});


/* ===================================
      STEP BOX HOVER EFFECT
=================================== */

const stepBoxes =
document.querySelectorAll('.step-box');

stepBoxes.forEach(box => {

    box.addEventListener('mouseenter', () => {

        box.style.transform =
        'translateY(-15px)';
    });

    box.addEventListener('mouseleave', () => {

        box.style.transform =
        'translateY(0)';
    });

});


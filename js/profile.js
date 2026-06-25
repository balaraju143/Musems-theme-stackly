/* ===================================
      COUNTER ANIMATION
=================================== */
const counters = document.querySelectorAll('.counter');

const counterObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const counter = entry.target;

            const target = +counter.getAttribute('data-target');

            const duration = 2000; // 2 seconds

            const incrementTime = 20;

            const totalSteps = duration / incrementTime;

            const increment = target / totalSteps;

            let current = 0;

            const updateCounter = () => {

                current += increment;

                if (current < target) {

                    counter.innerText = Math.floor(current);

                    setTimeout(updateCounter, incrementTime);

                } else {

                    counter.innerText = target + "+";
                }

            };

            updateCounter();

            counterObserver.unobserve(counter);

        }

    });

}, {
    threshold: 0.5
});

counters.forEach(counter => {

    counterObserver.observe(counter);

});


/* ===================================
      TEAM CARD HOVER EFFECT
=================================== */

const teamCards =
document.querySelectorAll('.team-card');

teamCards.forEach(card => {

    card.addEventListener('mousemove', (e) => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.transform =
        `perspective(1000px)
         rotateX(${-(y - rect.height / 2) / 25}deg)
         rotateY(${(x - rect.width / 2) / 25}deg)
         translateY(-10px)`;

    });

    card.addEventListener('mouseleave', () => {

        card.style.transform = '';
    });

});



const timelineItems =
document.querySelectorAll('.timeline-item');

const timelineObserver =
new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.classList.add('show');
        }

    });

}, {
    threshold:0.3
});

timelineItems.forEach(item => {

    timelineObserver.observe(item);

});
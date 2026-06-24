/* ===================================
      SCROLL REVEAL
=================================== */

const revealItems = document.querySelectorAll(
'.story-wrapper, .article-card, .timeline-box, .newsletter-box'
);

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.classList.add('show');

        }

    });

}, {
    threshold:0.2
});

revealItems.forEach(item => {

    revealObserver.observe(item);

});


/* ===================================
      FLOATING HERO EFFECT
=================================== */

const hero = document.querySelector('.journal-hero');

window.addEventListener('mousemove', (e) => {

    if(hero){

        const x = (window.innerWidth / 2 - e.pageX) / 40;

        const y = (window.innerHeight / 2 - e.pageY) / 40;

        hero.style.backgroundPosition =
        `${50 + x}% ${50 + y}%`;
    }

});


/* ===================================
      ARTICLE CARD STAGGER EFFECT
=================================== */

const articleCards =
document.querySelectorAll('.article-card');

articleCards.forEach((card, index) => {

    card.style.transitionDelay =
    `${index * 0.2}s`;

});


/* ===================================
      AUTO QUOTE SLIDER
=================================== */

const quotes =
document.querySelectorAll('.quote');

let currentQuote = 0;

function changeQuote(){

    quotes.forEach(quote => {

        quote.classList.remove('active');

    });

    currentQuote++;

    if(currentQuote >= quotes.length){

        currentQuote = 0;
    }

    quotes[currentQuote]
    .classList.add('active');
}

if(quotes.length > 0){

    quotes[0].classList.add('active');

    setInterval(changeQuote, 4000);
}


/* ===================================
      NEWSLETTER VALIDATION
=================================== */
const newsletterForm =
document.querySelector('.newsletter-form');

const emailInput =
document.querySelector('#newsletterEmail');

const errorMsg =
document.querySelector('.email-error');

if(newsletterForm){

    newsletterForm.addEventListener('submit',(e)=>{

        e.preventDefault();

        const pattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if(emailInput.value.trim() === ''){

            errorMsg.textContent =
            'Please enter your email address';

        }

        else if(!pattern.test(emailInput.value)){

            errorMsg.textContent =
            'Please enter a valid email address';

        }

        else{

            errorMsg.style.color = '#fff';

            errorMsg.textContent =
            'Subscribed Successfully!';

            emailInput.value = '';

            setTimeout(()=>{

                errorMsg.textContent = '';

            },3000);
        }

    });

}
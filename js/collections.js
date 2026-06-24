/* ===================================
      SCROLL REVEAL
=================================== */

const revealItems = document.querySelectorAll(
'.masterpiece-card, .gallery-grid img, .category-card, .virtual-card, .collection-cta'
);

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.classList.add('show');

        }

    });

}, {
    threshold: 0.2
});

revealItems.forEach(item => {

    revealObserver.observe(item);

});


/* ===================================
      LETTER REVEAL HERO TITLE
=================================== */

const heroTitle =
document.querySelector('.collections-content h1');

if(heroTitle){

    const text = heroTitle.innerText;

    heroTitle.innerHTML = '';

    [...text].forEach((letter, index) => {

        const span = document.createElement('span');

        span.innerText = letter;

        span.style.animationDelay =
        `${index * 0.05}s`;

        heroTitle.appendChild(span);

    });

}


/* ===================================
      GALLERY IMAGE PARALLAX
=================================== */

const galleryImages =
document.querySelectorAll('.gallery-grid img');

window.addEventListener('scroll', () => {

    galleryImages.forEach(img => {

        const speed = window.scrollY * 0.03;

        img.style.transform =
        `translateY(${speed}px) scale(1.03)`;

    });

});


/* ===================================
      AUTO SLIDER
=================================== */

const track =
document.querySelector('.virtual-track');

if(track){

    let scrollAmount = 0;

    setInterval(() => {

        scrollAmount += 320;

        if(scrollAmount >= track.scrollWidth / 2){

            scrollAmount = 0;
        }

        track.style.transform =
        `translateX(-${scrollAmount}px)`;

    }, 3000);

}


/* ===================================
      CATEGORY HOVER EFFECT
=================================== */

const categories =
document.querySelectorAll('.category-card');

categories.forEach(card => {

    card.addEventListener('mousemove', (e) => {

        const rect = card.getBoundingClientRect();

        const x =
        e.clientX - rect.left - rect.width / 2;

        const y =
        e.clientY - rect.top - rect.height / 2;

        card.style.transform =
        `rotateY(${x / 20}deg)
         rotateX(${-y / 20}deg)
         translateY(-10px)`;

    });

    card.addEventListener('mouseleave', () => {

        card.style.transform =
        'rotateY(0) rotateX(0)';
    });

});

const galleryImages =
document.querySelectorAll('.gallery-grid img');

const imageObserver =
new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.classList.add('show');

            imageObserver.unobserve(entry.target);
        }

    });

}, {
    threshold:0.2
});

galleryImages.forEach(img => {

    imageObserver.observe(img);

});
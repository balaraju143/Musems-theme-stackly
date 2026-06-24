/* ===================================
        MOBILE SIDEBAR
=================================== */

const menuToggle =
document.querySelector('.menu-toggle');

const sidebar =
document.querySelector('.sidebar');

if(menuToggle && sidebar){

    menuToggle.addEventListener('click', () => {

        sidebar.classList.toggle('show');

    });

}


/* ===================================
        SHOW USER DETAILS
=================================== */

const userName =
localStorage.getItem('userName');

const userEmail =
localStorage.getItem('userEmail');

const nameElement =
document.getElementById('userName');

const emailElement =
document.getElementById('userEmail');

if(userName && nameElement){

    nameElement.textContent = userName;

}

if(userEmail && emailElement){

    emailElement.textContent =
    userEmail;

}


/* ===================================
        LOGOUT FUNCTION
=================================== */

const logoutBtn =
document.querySelector('.logout-btn');

if(logoutBtn){

    logoutBtn.addEventListener('click', (e) => {

        e.preventDefault();

        localStorage.removeItem('userName');
        localStorage.removeItem('userEmail');

        window.location.href = 'index.html';

    });

}
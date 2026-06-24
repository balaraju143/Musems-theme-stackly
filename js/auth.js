/* ===================================
      PASSWORD SHOW / HIDE
=================================== */

const togglePassword =
document.getElementById('togglePassword');

const passwordField =
document.getElementById('password');

togglePassword.addEventListener('click', () => {

    if (passwordField.type === 'password') {

        passwordField.type = 'text';

        togglePassword.classList.replace(
            'fa-eye',
            'fa-eye-slash'
        );

    } else {

        passwordField.type = 'password';

        togglePassword.classList.replace(
            'fa-eye-slash',
            'fa-eye'
        );
    }

});


/* ===================================
        REMOVE ERROR AFTER 3 SEC
=================================== */

function removeError(errorElement) {

    setTimeout(() => {

        errorElement.textContent = '';

    }, 3000);
}





const selectedRole =
document.getElementById('selectedRole');

const roleOptions =
document.getElementById('roleOptions');

const roleInput =
document.getElementById('role');


selectedRole.addEventListener('click', () => {

    roleOptions.classList.toggle('show');

});


function selectRole(role){

    roleInput.value = role;

    selectedRole.innerHTML = `
        ${role.charAt(0).toUpperCase() + role.slice(1)}
        <i class="fas fa-chevron-down"></i>
    `;

    roleOptions.classList.remove('show');

    document.getElementById('roleError')
    .textContent = '';
}


document.addEventListener('click', (e) => {

    if(!e.target.closest('.custom-select')){

        roleOptions.classList.remove('show');
    }

});
/* ===================================
          LOGIN VALIDATION
=================================== */

const loginForm =
document.getElementById('loginForm');

loginForm.addEventListener('submit', (e) => {

    e.preventDefault();

    let isValid = true;

    const name =
    document.getElementById('name');

    const role =
    document.getElementById('role');

    const email =
    document.getElementById('email');

    const password =
    document.getElementById('password');


    const nameError =
    document.getElementById('nameError');

    const roleError =
    document.getElementById('roleError');

    const emailError =
    document.getElementById('emailError');

    const passwordError =
    document.getElementById('passwordError');


    /* CLEAR OLD ERRORS */

    nameError.textContent = '';

    roleError.textContent = '';

    emailError.textContent = '';

    passwordError.textContent = '';


    /* ===================================
            NAME VALIDATION
    =================================== */

    const namePattern =
    /^[A-Za-z\s]+$/;

    if (name.value.trim() === '') {

        nameError.textContent =
        'Name is required';

        removeError(nameError);

        isValid = false;
    }

    else if (!namePattern.test(name.value.trim())) {

        nameError.textContent =
        'Only letters are allowed';

        removeError(nameError);

        isValid = false;
    }


    /* ===================================
            ROLE VALIDATION
    =================================== */

    if (role.value === '') {

        roleError.textContent =
        'Please select a role';

        removeError(roleError);

        isValid = false;
    }


    /* ===================================
            EMAIL VALIDATION
    =================================== */

    const emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email.value.trim() === '') {

        emailError.textContent =
        'Email is required';

        removeError(emailError);

        isValid = false;
    }

    else if (!emailPattern.test(email.value.trim())) {

        emailError.textContent =
        'Enter a valid email address';

        removeError(emailError);

        isValid = false;
    }


    /* ===================================
          PASSWORD VALIDATION
    =================================== */

    if (password.value.trim() === '') {

        passwordError.textContent =
        'Password is required';

        removeError(passwordError);

        isValid = false;
    }

    else if (password.value.length < 6) {

        passwordError.textContent =
        'Password must contain at least 6 characters';

        removeError(passwordError);

        isValid = false;
    }


    /* ===================================
            ROLEWISE DASHBOARD
    =================================== */
if (isValid) {

    switch (roleInput.value) {

        case 'visitor':

            window.location.href =
            'visitor-dashboard.html';

            break;


        case 'curator':

            window.location.href =
            'curator-dashboard.html';

            break;


        case 'admin':

            window.location.href =
            'admin-dashboard.html';

            break;


        default:

            document.getElementById('roleError')
            .textContent =
            'Please select a valid role';

            removeError(
                document.getElementById('roleError')
            );
    }

}
});


/* ===================================
      REMOVE ERROR WHILE TYPING
=================================== */

document.getElementById('name')
.addEventListener('input', () => {

    document.getElementById('nameError')
    .textContent = '';
});


document.getElementById('email')
.addEventListener('input', () => {

    document.getElementById('emailError')
    .textContent = '';
});


document.getElementById('password')
.addEventListener('input', () => {

    document.getElementById('passwordError')
    .textContent = '';
});


document.getElementById('role')
.addEventListener('change', () => {

    document.getElementById('roleError')
    .textContent = '';
});
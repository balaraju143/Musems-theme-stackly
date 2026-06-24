/* ===================================
      PASSWORD TOGGLE
=================================== */

function togglePassword(fieldId, iconId){

    const field =
    document.getElementById(fieldId);

    const icon =
    document.getElementById(iconId);

    icon.addEventListener('click', () => {

        if(field.type === 'password'){

            field.type = 'text';

            icon.classList.replace(
                'fa-eye',
                'fa-eye-slash'
            );

        }else{

            field.type = 'password';

            icon.classList.replace(
                'fa-eye-slash',
                'fa-eye'
            );
        }

    });

}

togglePassword('password', 'togglePassword');
togglePassword('confirmPassword', 'toggleConfirm');


/* ===================================
      CUSTOM ROLE DROPDOWN
=================================== */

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

}

document.addEventListener('click', (e) => {

    if(!e.target.closest('.custom-select')){

        roleOptions.classList.remove('show');
    }

});


/* ===================================
      REMOVE ERROR AFTER 3 SEC
=================================== */

function showError(id, message){

    const error =
    document.getElementById(id);

    error.textContent = message;

    setTimeout(() => {

        error.textContent = '';

    }, 3000);
}


/* ===================================
      FORM VALIDATION
=================================== */

const form =
document.getElementById('registerForm');

form.addEventListener('submit', (e) => {

    e.preventDefault();

    let isValid = true;

    const name =
    document.getElementById('name');

    const email =
    document.getElementById('email');

    const phone =
    document.getElementById('phone');

    const password =
    document.getElementById('password');

    const confirmPassword =
    document.getElementById('confirmPassword');


    /* NAME */

    if(!/^[A-Za-z\s]+$/
        .test(name.value.trim())){

        showError(
            'nameError',
            'Only letters allowed'
        );

        isValid = false;
    }


    /* EMAIL */

    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/
        .test(email.value.trim())){

        showError(
            'emailError',
            'Enter valid email'
        );

        isValid = false;
    }


    /* PHONE */

    if(!/^\d{10}$/
        .test(phone.value.trim())){

        showError(
            'phoneError',
            'Enter valid 10 digit number'
        );

        isValid = false;
    }


    /* ROLE */

    if(roleInput.value === ''){

        showError(
            'roleError',
            'Please select role'
        );

        isValid = false;
    }


    /* PASSWORD */

    if(password.value.length < 6){

        showError(
            'passwordError',
            'Minimum 6 characters required'
        );

        isValid = false;
    }


    /* CONFIRM PASSWORD */

    if(password.value !==
        confirmPassword.value){

        showError(
            'confirmError',
            'Passwords do not match'
        );

        isValid = false;
    }


    /* SUCCESS */

    if(isValid){

        let success =
        document.getElementById('successMsg');

        success.textContent =
        'Account created successfully. Redirecting to login...';

        setTimeout(() => {

            window.location.href =
            'login.html';

        }, 3000);

    }

});
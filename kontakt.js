const contactForm = document.querySelector('#kontaktformular');
const requiredMessages = {
    navn: 'Skriv dit navn.',
    email: 'Skriv din e-mailadresse.',
    besked: 'Skriv en besked.'
};

function validateField(field) {
    const error = document.getElementById(field.id + '-fejl');
    let message = '';

    if (!field.value.trim()) {
        message = requiredMessages[field.id];
    } else if (field.validity.typeMismatch) {
        message = 'Skriv en gyldig e-mailadresse, fx navn@eksempel.dk.';
    }

    field.setCustomValidity(message);
    field.setAttribute('aria-invalid', String(Boolean(message)));
    error.textContent = message;
}

for (const field of contactForm.querySelectorAll('input, textarea')) {
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => {
        if (field.getAttribute('aria-invalid') === 'true') validateField(field);
    });
}

// Afsendelse afventer aftale om modtager og metode.
contactForm.addEventListener('submit', event => event.preventDefault());

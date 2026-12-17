const contactForm = document.querySelector('#kontaktformular');
const requiredMessages = {
    navn: 'Skriv dit navn.',
    email: 'Skriv din e-mailadresse.',
    besked: 'Skriv en besked.'
};

function showError(field, message) {
    field.setCustomValidity(message);
    field.setAttribute('aria-invalid', String(Boolean(message)));
    document.getElementById(field.id + '-fejl').textContent = message;
}

function validateField(field) {
    let message = '';

    if (!field.value.trim()) {
        message = requiredMessages[field.id];
    } else if (field.validity.typeMismatch) {
        message = 'Skriv en gyldig e-mailadresse, fx navn@eksempel.dk.';
    }

    showError(field, message);
}

const fields = contactForm.querySelectorAll('input, textarea');
const sendButton = contactForm.querySelector('button');
const sendStatus = document.getElementById('send-status');
const confirmation = document.querySelector('.confirmation');

confirmation.addEventListener('close', () => sendButton.focus());

for (const field of fields) {
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => {
        if (field.getAttribute('aria-invalid') === 'true') validateField(field);
        sendStatus.textContent = '';
    });
}

sendButton.disabled = false;
sendStatus.textContent = '';
contactForm.noValidate = true;

contactForm.addEventListener('submit', async event => {
    event.preventDefault();
    if (sendButton.disabled) return;

    fields.forEach(validateField);
    if (!contactForm.reportValidity()) return;

    if (location.protocol === 'file:') {
        sendStatus.textContent = 'Åbn kontaktsiden på webhotellet for at sende din besked.';
        return;
    }

    sendButton.disabled = true;
    fields.forEach(field => field.readOnly = true);
    sendStatus.textContent = 'Sender beskeden…';

    try {
        const response = await fetch(contactForm.action, {
            method: 'POST',
            body: new FormData(contactForm),
            signal: AbortSignal.timeout(45000)
        });
        const result = await response.json();

        if (response.ok && result.sent === true) {
            contactForm.reset();
            sendStatus.textContent = '';
            confirmation.showModal();
        } else if (response.status === 422 && result.errors) {
            for (const field of fields) showError(field, result.errors[field.id] || '');
            sendStatus.textContent = 'Ret de markerede felter og prøv igen.';
            contactForm.querySelector('[aria-invalid="true"]')?.focus();
        } else {
            sendStatus.textContent = 'Beskeden kunne ikke sendes. Prøv igen eller skriv til eaf001@edu.zealand.dk.';
        }
    } catch {
        sendStatus.textContent = 'Afsendelsen kunne ikke bekræftes. Prøv igen eller skriv til eaf001@edu.zealand.dk.';
    } finally {
        fields.forEach(field => field.readOnly = false);
        sendButton.disabled = false;
    }
});

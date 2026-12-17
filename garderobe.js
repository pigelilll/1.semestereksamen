const doors = document.querySelector('.doors');
const categories = document.querySelectorAll('.categories button');
const hint = document.querySelector('.hint');
const detail = document.querySelector('.detail');
const closedHint = hint.textContent;
const desktop = window.matchMedia('(min-width: 768px)');
let opener;

function selectCategory(selected) {
    for (const button of categories) {
        const panel = document.getElementById(button.getAttribute('aria-controls'));
        panel.hidden = button !== selected;
        button.setAttribute('aria-expanded', String(!panel.hidden));
    }

    doors.setAttribute('aria-expanded', String(Boolean(selected)));
    doors.setAttribute('aria-label', selected ? 'Luk skabet' : 'Åbn skabet – Min vej hertil');
    hint.textContent = selected
        ? document.getElementById(selected.getAttribute('aria-controls')).dataset.hint
        : closedHint;
}

doors.addEventListener('click', () => {
    selectCategory(doors.getAttribute('aria-expanded') === 'true' ? null : categories[0]);
});

for (const button of categories) {
    button.addEventListener('click', () => {
        const active = button.getAttribute('aria-expanded') === 'true';
        if (!active) selectCategory(button);
        else if (!desktop.matches) selectCategory(null);
    });
}

for (const item of document.querySelectorAll('.items button')) {
    item.addEventListener('click', () => {
        opener = item;
        detail.querySelector('.item-icon').className = item.querySelector('.item-icon').className;
        detail.querySelector('h2').textContent = item.dataset.title;
        detail.querySelector('p').textContent = item.dataset.description;
        detail.showModal();
    });
}

// Dialogens indhold er pakket ind, så kun klik udenfor rammer selve dialogen.
detail.addEventListener('click', event => {
    if (event.target === detail) detail.close();
});

detail.addEventListener('close', () => opener.focus({ preventScroll: true }));

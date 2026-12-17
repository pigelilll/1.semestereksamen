const wideLayout = window.matchMedia('(min-width: 768px)');
const visualButtons = document.querySelectorAll('.visual-grid .read-more');
const separateButtons = document.querySelectorAll('.behind article .read-more');
const sharedButton = document.querySelector('.behind > .read-more');

function setExpanded(button, expanded) {
    button.setAttribute('aria-expanded', String(expanded));
    button.textContent = expanded ? 'Vis mindre' : 'Læs mere';

    for (const id of button.getAttribute('aria-controls').split(' ')) {
        const text = document.getElementById(id);
        text.hidden = !expanded;
    }
}

for (const button of document.querySelectorAll('.read-more')) {
    button.addEventListener('click', event => {
        const opening = button.getAttribute('aria-expanded') !== 'true';
        setExpanded(button, opening);
        // Bevar læsepositionen ved klik og tryk, men hold tastaturfokus i syne.
        if (opening && event.detail > 0 && button.closest('.behind')) return;
        const bounds = button.getBoundingClientRect();
        if (bounds.top < 0 || bounds.bottom > window.innerHeight) {
            button.scrollIntoView({ block: 'nearest' });
        }
    });
}

// På større skærme står billedteksterne fremme, og de to sidste afsnit deler knap.
function updateLayout() {
    const wide = wideLayout.matches;
    const expanded = [...document.querySelectorAll('.behind .read-more')].some(
        button => !button.hidden && button.getAttribute('aria-expanded') === 'true'
    );

    for (const button of visualButtons) {
        button.hidden = wide;
        setExpanded(button, wide);
    }
    for (const button of separateButtons) {
        button.hidden = wide;
        setExpanded(button, expanded);
    }
    sharedButton.hidden = !wide;
    setExpanded(sharedButton, expanded);
}

wideLayout.addEventListener('change', updateLayout);
updateLayout();

const toggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');

function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Luk menu' : 'Åbn menu');
}

toggle.addEventListener('click', () => {
    setMenu(toggle.getAttribute('aria-expanded') !== 'true');
});

navigation.addEventListener('click', () => setMenu(false));

document.addEventListener('focusin', event => {
    if (toggle.getAttribute('aria-expanded') === 'true' &&
        event.target !== toggle && !navigation.contains(event.target)) {
        setMenu(false);
    }
});

document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        toggle.focus();
    }
});

window.matchMedia('(min-width: 768px)').addEventListener('change', () => setMenu(false));

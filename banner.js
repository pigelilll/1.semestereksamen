const banner = document.querySelector('.brand-strip');
const track = banner.querySelector('.brand-track');
const repeat = track.firstElementChild;
const pixelsPerSecond = 31;

// Flyt præcis én gentagelse. Den næste står nu på den førstes plads.
function fitBanner() {
    const width = repeat.getBoundingClientRect().width;
    if (!width) return;

    const count = Math.ceil(banner.clientWidth / width) + 1;
    while (track.childElementCount < count) {
        const copy = repeat.cloneNode(true);
        copy.setAttribute('aria-hidden', 'true');
        track.append(copy);
    }
    while (track.childElementCount > count) {
        track.lastElementChild.remove();
    }

    track.style.setProperty('--step', `${-width}px`);
    track.style.setProperty('--duration', `${width / pixelsPerSecond}s`);
}

const bannerObserver = new ResizeObserver(fitBanner);
bannerObserver.observe(banner);
bannerObserver.observe(repeat);

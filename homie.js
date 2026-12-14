let activeVideo = null;

for (const link of document.querySelectorAll('.video-links a')) {
    // YouTube afviser indlejring fra file://. Brug kortets oprindelige link dér.
    if (location.protocol === 'file:') continue;

    link.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();

        // Stop den forrige video, så to lydspor ikke spiller samtidig.
        if (activeVideo) {
            activeVideo.player.replaceWith(activeVideo.link);
        }

        const videoId = new URL(link.href).pathname.split('/').pop();
        const player = document.createElement('iframe');
        player.title = link.getAttribute('aria-label');
        player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
        player.referrerPolicy = 'strict-origin-when-cross-origin';
        player.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&playsinline=1`;
        link.replaceWith(player);
        activeVideo = { link, player };
        player.focus({ preventScroll: true });
    });
}

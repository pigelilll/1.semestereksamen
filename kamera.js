const photos = [
    { file: 'barndom.png', alt: 'Sort-hvidt billede af Ea som barn' },
    { file: 'IMG_8902.png', alt: 'Ea i en hvid top med sorte prikker' },
    { file: 'IMG_2128.png', alt: 'Ea med en orange blomst i håret', position: 'center top' },
    { file: 'IMG_2714.png', alt: 'Ea med løse krøller og store guldøreringe' },
    { file: 'IMG_3148.png', alt: 'Ea i en stribet bøllehat' },
    { file: 'IMG_8904.png', alt: 'Ea med opsat hår foran en glasdør' }
];

const cameraScreen = document.querySelector('.camera-screen');
const [previous, next] = document.querySelectorAll('.camera-controls button');
let currentPhoto = 0;

function showPhoto(index) {
    currentPhoto = (index + photos.length) % photos.length;
    const photo = photos[currentPhoto];
    const image = new Image();
    image.alt = `${currentPhoto + 1} af ${photos.length}: ${photo.alt}`;
    image.style.objectPosition = photo.position || 'center';
    image.src = 'assets/' + photo.file;
    cameraScreen.replaceChildren(image);
}

previous.addEventListener('click', () => showPhoto(currentPhoto - 1));
next.addEventListener('click', () => showPhoto(currentPhoto + 1));
showPhoto(0);

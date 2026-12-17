const photos = [
    { file: 'barndom.png', alt: 'Ea som barn, smilende i et sort-hvidt fotografi' },
    { file: 'IMG_8904.png', alt: 'Ea med opsat hår og prikket top foran en glasdør' },
    { file: 'IMG_8902.png', alt: 'Ea med hovedet på skrå i en hvid top med sorte prikker' },
    { file: 'IMG_9221.jpg', alt: 'Ea med løst, bølget hår og lyseblå perlehalskæde' },
    { file: 'IMG_9262.jpg', alt: 'Ea smiler med hovedet på skrå og lyseblå perlehalskæde' }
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

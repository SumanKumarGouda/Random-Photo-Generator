const imageContainerEL = document.querySelector('.image-container');
const btnEL = document.querySelector('.btn');

btnEL.addEventListener('click', () => {
    imageNum= 4;
    addNewImages();
});


function addNewImages() {
    // Implementation for adding new images
    for (let index = 0; index < imageNum; index++) {
        const newImgEl = document.createElement('img');
        newImgEl.src = `https://picsum.photos/300?random=${Math.floor(Math.random() * 1000)}`;
        imageContainerEL.appendChild(newImgEl);
    }
}

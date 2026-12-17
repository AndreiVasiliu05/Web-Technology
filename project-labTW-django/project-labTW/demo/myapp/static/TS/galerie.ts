const images: string[] = [
    "/static/MEDIA/g1.jpeg",
    "/static/MEDIA/g2.jpeg",
    "/static/MEDIA/g3.jpeg",
    "/static/MEDIA/g4.jpeg"
];

const mainImage = document.getElementById("carousel-image") as HTMLImageElement;
if (!mainImage) throw new Error("Elementul #carousel-image nu a fost găsit");

let currentIndex = 0;

function showNextImage() {
    currentIndex = (currentIndex + 1) % images.length;

    mainImage.style.opacity = "0";

    setTimeout(() => {
        mainImage.src = images[currentIndex]!;
        mainImage.style.opacity = "1";
    }, 400);
}

setInterval(showNextImage, 3000);
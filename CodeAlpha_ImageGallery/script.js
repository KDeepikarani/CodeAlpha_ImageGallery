let currentIndex = 0;
const images = document.querySelectorAll(".gallery img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

function openLightbox(index) {
    currentIndex = index;
    lightbox.style.display = "flex";
    lightboxImg.src = images[currentIndex].src;
}

function closeLightbox() {
    lightbox.style.display = "none";
}

function nextImg() {
    currentIndex = (currentIndex + 1) % images.length;
    lightboxImg.src = images[currentIndex].src;
}

function prevImg() {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    lightboxImg.src = images[currentIndex].src;
}

// Filter buttons
function filterImages(category) {
    images.forEach(img => {
        img.style.display = (category === "all" || img.classList.contains(category)) ? "block" : "none";
    });

    document.querySelectorAll(".btn").forEach(btn => btn.classList.remove("active"));
    event.target.classList.add("active");
}

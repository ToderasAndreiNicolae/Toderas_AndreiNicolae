document.addEventListener('DOMContentLoaded', () => {
    const monitorSection = document.getElementById('monitorizare');
    const images = document.querySelectorAll('.m-img');
    let currentIndex = 0;
    let slideshowInterval = null; 

    const runSlideshow = () => {
        images[currentIndex].style.display = 'none';
        currentIndex = (currentIndex + 1) % images.length;
        images[currentIndex].style.display = 'block';
    };

    monitorSection.addEventListener('dblclick', () => {
        if (slideshowInterval) {
            clearInterval(slideshowInterval);
            slideshowInterval = null;
            images.forEach(img => img.style.display = 'none');
            currentIndex = 0;
            images[currentIndex].style.display = 'block';
        } else {
            slideshowInterval = setInterval(runSlideshow, 3000);
        }
    });

    images.forEach((img, index) => {
        img.style.display = index === 0 ? 'block' : 'none';
    });
});
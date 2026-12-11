// This script handles the opening and closing of full-size images and videos

function openLightbox(sourceUrl, mediaType) {
    const lightbox = document.getElementById('lightbox');
    const contentContainer = document.getElementById('lightbox-content');
    
    // Clear previous content
    contentContainer.innerHTML = '';

    if (mediaType === 'image') {
        const img = document.createElement('img');
        img.src = sourceUrl;
        contentContainer.appendChild(img);
    } else if (mediaType === 'video') {
        const video = document.createElement('video');
        video.src = sourceUrl;
        video.controls = true;
        video.autoplay = true;
        contentContainer.appendChild(video);
    }

    // Show the lightbox
    lightbox.classList.add('active');
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    const contentContainer = document.getElementById('lightbox-content');
    
    // Hide lightbox
    lightbox.classList.remove('active');
    
    // Clear content to stop videos from playing in the background
    contentContainer.innerHTML = '';
}
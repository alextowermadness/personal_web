/*
 * Random Image Display Implementation
 */

// Array of images
const imageArray = [
    'image1.jpg',  
    'image2.jpg',
    'image3.jpg',
    'image4.jpg'
];

// Keep track of used images
let usedImages = [];

// Function to display random image
function showRandomImage() {
    const pic = document.getElementById('pic');
    
    // Reset used images if all have been shown
    if (usedImages.length === imageArray.length) {
        usedImages = [];
    }
    
    // Get available images
    const availableImages = imageArray.filter(img => !usedImages.includes(img));
    
    // Select random image
    const randNum = Math.floor(Math.random() * availableImages.length);
    const imageToDisplay = availableImages[randNum];
    
    // Add animation class
    pic.classList.add('fade-out');
    
    // Change image after fade out
    setTimeout(() => {
        pic.src = imageToDisplay;
        usedImages.push(imageToDisplay);
        pic.classList.remove('fade-out');
        pic.classList.add('fade-in');
        
        // Remove fade-in class after animation
        setTimeout(() => {
            pic.classList.remove('fade-in');
        }, 500);
    }, 300);
}
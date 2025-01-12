// Array of image paths (ensure these match your actual file locations and extensions)
const images = [
    "z-image-1.jpg",
    "z-image-2.png",
    "z-image-3.png",
    "z-image-4.png",
    "z-image-5.png"
  ];
  
  let currentIndex = 0;
  
  // Function to change the image
  function changeImage() {
    const imgElement = document.getElementById("slideshow");
    currentIndex = (currentIndex + 1) % images.length; // Cycle through the images
  
    // Update the image source
    const newSrc = images[currentIndex];
    console.log("Changing image to:", newSrc); // Debugging log
    imgElement.src = newSrc;
  }
  
  // Change image every 10 seconds
  setInterval(changeImage, 5000);
  
const galleryContainer = document.getElementById('gallery');
const uploadButton = document.getElementById('upload_button');

// Replace with your Cloudinary details
const cloudName = 'doautkzw4';   // Change this
const uploadPreset = 'ivu5oode';   // Change this

// Set up Cloudinary Upload Widget
const cloudinaryWidget = cloudinary.createUploadWidget({
  cloudName: cloudName,
  uploadPreset: uploadPreset,
  multiple: true,
  sources: ['local', 'url', 'camera'],
  showAdvancedOptions: false,
  cropping: false,
  maxFiles: 10
}, (error, result) => {
  if (error) {
    console.error('Upload Error:', error);
  } else if (result && result.event === 'success') {
    console.log('Upload Success:', result.info.secure_url);
    addImageToGallery(result.info.secure_url);
  }
});

// Open widget when button is clicked
uploadButton.addEventListener('click', () => {
  cloudinaryWidget.open();
});

// Add image to gallery
function addImageToGallery(url) {
  const img = document.createElement('img');
  img.src = url;
  galleryContainer.prepend(img); // newest at top
}

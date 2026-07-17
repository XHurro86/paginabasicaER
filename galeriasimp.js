function openModal(img) {
    const modal = document.getElementById("imageModal");
    const modalImg = document.getElementById("fullImage");
    const captionText = document.getElementById("caption");
    
    modal.style.display = "block";
    modalImg.src = img.src;
    captionText.innerHTML = img.alt;
}

function closeModal() {
    document.getElementById("imageModal").style.display = "none";
}


window.onclick = function(event) {
    const modal = document.getElementById("imageModal");
    if (event.target == modal) {
        modal.style.display = "none";
    }
}


document.onkeydown = function(event) {
    const modal = document.getElementById("imageModal");
    if (event.key === "Escape" && modal.style.display === "block") {
        modal.style.display = "none";
    }
};
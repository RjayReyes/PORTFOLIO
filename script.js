const cursor = document.querySelector(".cursor-circle");

console.log("Cursor found:", cursor);

document.addEventListener("mousemove", function(event) {
    if (cursor) {
        cursor.style.left = event.clientX + "px";
        cursor.style.top = event.clientY + "px";
    }
});
function openCertificate(image) {
    const viewer = document.getElementById("certificateViewer");
    const enlargedImage = document.getElementById("enlargedCertificate");

    enlargedImage.src = image.src;
    viewer.style.display = "flex";
}

function closeCertificate() {
    const viewer = document.getElementById("certificateViewer");

    viewer.style.display = "none";
}

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeCertificate();
    }
});
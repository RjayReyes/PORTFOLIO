const cursor = document.querySelector(".cursor-circle");

console.log("Cursor found:", cursor);

document.addEventListener("mousemove", function(event) {
    if (cursor) {
        cursor.style.left = event.clientX + "px";
        cursor.style.top = event.clientY + "px";
    }
});
// Scroll animation
window.addEventListener("scroll", function() {
    document.querySelectorAll(".card").forEach(function(card) {
        let position = card.getBoundingClientRect().top;
        let screenHeight = window.innerHeight;

        if(position < screenHeight - 100) {
            card.style.animation = "fadeUp 1s forwards";
        }
    });
});

// Popup functions
function showInfo() {
    document.getElementById("popup").style.display = "block";
}

function closePopup() {
    document.getElementById("popup").style.display = "none";
}
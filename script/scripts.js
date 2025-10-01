let posters = document.querySelectorAll(".pelicula img");
let overlay = document.getElementById("video");
let video = overlay.querySelector("video");

let videos = {
    "High Potential": "assets/HighPotential.mp4",
    "Upgraded": "assets/Upgraded.mp4",
    "Fear Street Prom Queen": "assets/Fear_Street_Prom_Queen.mp4",
    "Final Destination": "assets/FinalDestination.mp4",
    "Abigail": "assets/Abigail.mp4",
    "F1": "assets/F1.mp4",
    "Brick": "assets/Brick.mp4",
    "Companion": "assets/Companion.mp4",
    "Bet": "assets/Bet.mp4",
    "20th Century Girl": "assets/20thcenturygirl.mp4",
    "Lighter & Princess": "assets/Lighter&Princess.mp4",
    "Snowdrop": "assets/Snowdrop.mp4"
};

posters.forEach(poster => {
    poster.addEventListener("click", () => {
        const nombre = poster.alt; 
        if (videos[nombre]) {
            video.src = videos[nombre];
            overlay.style.display = "flex";
            video.currentTime = 0;
        }
    });
});

overlay.addEventListener("click", (e) => {
    if (e.target === overlay) {
        video.pause();
        video.src = "";
        overlay.style.display = "none";
    }
});

const button = document.getElementById("theme");
const body = document.body;
button.addEventListener("click", () => {
    body.classList.toggle("claro"); 
});



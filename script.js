const cards = document.querySelectorAll(".card");
const buttons = document.querySelectorAll(".readBtn");

const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
const imgName = document.getElementById("imgName");
const modalDesc = document.getElementById("modalDesc");
const closeBtn = document.getElementById("closeBtn");
const modeBtn = document.getElementById("modeBtn");


const descriptions = [
  "The Great Wall is a massive historic wall built in China.",
  "Chichen Itza is a famous Mayan pyramid in Mexico.",
  "Machu Picchu is an ancient Incan city in Peru.",
  "Petra is a rock-cut historical city in Jordan.",
  "Christ the Redeemer is a giant statue in Brazil.",
  "The Colosseum is an ancient Roman amphitheater in Italy.",
  "The Taj Mahal is a white marble monument in India."
];

buttons.forEach((btn, index) => {
  btn.addEventListener("click", () => {

    const img = cards[index].querySelector("img");

    // show clicked image in modal
    modalImg.src = img.src;

    // show image name at bottom
    imgName.textContent = img.alt;

    // show description
    modalDesc.textContent = descriptions[index];

    modal.style.display = "block";
  });
});

// close modal
closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});

// dark&white modal
modeBtn.onclick = () => {

  document.body.classList.toggle("light");
  document.body.classList.toggle("dark");

  if(document.body.classList.contains("light")){
    modeBtn.innerText = "🌙";
 } else {
    modeBtn.innerText = "☀️";
  }
};

function closePopup() {
    document.getElementById("popup").style.display = "none";
}




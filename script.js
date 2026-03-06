/* ================= Typing Effect ================= */
const text = "Merry Cris Segisa";
let index = 0;

function typeEffect(){
    if(index < text.length){
        document.getElementById("typing").innerHTML += text.charAt(index);
        index++;
        setTimeout(typeEffect, 80);
    }
}

window.onload = typeEffect;


/* ================= Scroll Reveal ================= */
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
    sections.forEach(sec=>{
        const top = sec.getBoundingClientRect().top;
        if(top < window.innerHeight - 100){
            sec.classList.add("show");
        }
    });
});


/* ================= Skill Bar Animation ================= */
window.addEventListener("scroll", ()=>{
    document.querySelectorAll(".progress-bar").forEach(bar=>{
        const top = bar.getBoundingClientRect().top;
        if(top < window.innerHeight){
            bar.style.width = bar.getAttribute("data-progress");
        }
    });
});

const modal = document.getElementById("project-modal");
const modalImg = document.getElementById("modal-img");
const modalVideo = document.getElementById("modal-video");
const modalYT = document.getElementById("modal-yt"); // YouTube iframe

const closeBtn = document.querySelector(".close");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

let mediaList = [];
let currentIndex = 0;

// Open modal
document.querySelectorAll(".view-btn").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    const images = card.dataset.images ? card.dataset.images.split(",") : [];
    const media = card.dataset.media ? card.dataset.media.split(",") : [];

    mediaList = images.length ? images : media;
    currentIndex = 0;
    openModal();
  });
});

function openModal() {
  modal.style.display = "flex";
  showMedia();
}

function showMedia() {
  const current = mediaList[currentIndex];

  // Reset display
  modalImg.style.display = "none";
  modalVideo.style.display = "none";
  modalYT.style.display = "none";

  // YouTube
  if (current.includes("youtube.com") || current.includes("youtu.be")) {
    modalYT.style.display = "block";
    modalYT.src = current;
  }

  // MP4 Video
  else if (current.toLowerCase().endsWith(".mp4")) {
    modalVideo.style.display = "block";
    modalVideo.src = current;
  }

  // Image
  else {
    modalImg.style.display = "block";
    modalImg.src = current;
  }
}

// Navigation
prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + mediaList.length) % mediaList.length;
  showMedia();
});

nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % mediaList.length;
  showMedia();
});

// Close modal
closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
  modalVideo.pause();
  modalYT.src = "";
});

// Close modal on outside click
window.addEventListener("click", (e) => {
  if (e.target == modal) {
    modal.style.display = "none";
    modalVideo.pause();
    modalYT.src = "";
  }
});
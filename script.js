// --- Grab-to-scroll (no jump version) ---
let isDown = false;
let startX, startY;
let scrollLeft, scrollTop;
const scrollContainer = document.documentElement;

window.addEventListener("mousedown", e => {
  isDown = true;
  document.body.style.cursor = "grabbing";
  startX = e.pageX;
  startY = e.pageY;
  scrollLeft = window.scrollX;
  scrollTop = window.scrollY;
});

window.addEventListener("mouseleave", () => {
  isDown = false;
  document.body.style.cursor = "grab";
});

window.addEventListener("mouseup", () => {
  isDown = false;
  document.body.style.cursor = "grab";
});

window.addEventListener("mousemove", e => {
  if (!isDown) return;
  e.preventDefault();
  const dx = e.pageX - startX;
  const dy = e.pageY - startY;
  window.scrollTo({
    left: scrollLeft - dx,
    top: scrollTop - dy,
    behavior: "instant" // makes it smooth but without “jumping”
  });
});



// --- 2. Click-to-enlarge image modal ---
const images = document.querySelectorAll(".grid img");
const modal = document.createElement("div");
modal.classList.add("modal");
const modalImg = document.createElement("img");
modal.appendChild(modalImg);
document.body.appendChild(modal);

images.forEach(img => {
  img.addEventListener("click", () => {
    modalImg.src = img.src;
    modal.style.display = "flex";
  });
});

modal.addEventListener("click", () => {
  modal.style.display = "none";
});
// Fade-in animation when images enter viewport
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, {
  threshold: 0.2 // triggers when 20% of the image is visible
});

document.querySelectorAll(".masonry img").forEach(img => {
  observer.observe(img);
});

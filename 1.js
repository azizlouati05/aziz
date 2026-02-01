const noBtn = document.getElementById("noBtn");

let count = 0; // ✅ FIX 1: define count

// Move NO when trying to click or hover
noBtn.addEventListener("mouseenter", moveNo);
noBtn.addEventListener("click", (e) => {
  e.preventDefault();
  moveNo();
});

function moveNo() {
  count++;

  const parent = noBtn.parentElement;

  const maxX = parent.clientWidth - noBtn.offsetWidth;
  const maxY = parent.clientHeight - noBtn.offsetHeight;

  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";

  // Remove NO after 6 tries

}

function yesClicked() {
  window.location.href = "11.html";
}

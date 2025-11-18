// EXISTING UI logic remains...

const surfaceInfo = document.getElementById("surfaceInfo");

const surfaceDescriptions = {
  O: "Oklusal – Permukaan pengunyah di bagian atas gigi (pit & fissure).",
  D: "Distal – Permukaan belakang gigi, menjauhi garis tengah rahang.",
  B: "Buccal – Permukaan yang menghadap pipi/bibir, terlihat saat tersenyum.",
  L: "Lingual – Permukaan yang menghadap ke lidah atau palatum.",
  M: "Mesial – Permukaan bagian depan menuju gigi tetangga dekat garis tengah."
};

document.querySelectorAll(".surface-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const code = btn.dataset.surface;
    surfaceInfo.textContent = surfaceDescriptions[code];
    surfaceInfo.classList.remove("hidden");

    // Kirim event ke index.js
    window.dispatchEvent(new CustomEvent("rotateToSurface", { detail: code }));
  });
});

// hide info on tap anywhere
surfaceInfo.addEventListener("click", () => {
  surfaceInfo.classList.add("hidden");
});

let gigiModel; // pastikan model sudah disimpan di variabel ini

// Saat model dimuat (contoh):
loader.load('./model/gigi.glb', gltf => {
  gigiModel = gltf.scene;
  scene.add(gigiModel);
});

// ROTATION HANDLER
window.addEventListener("rotateToSurface", (e) => {
  if (!gigiModel) return;
  const surface = e.detail;

  const rotations = {
    O: { x: -1.2, y: 0 },        // Lihat permukaan atas (mengunyah)
    D: { x: 0, y: -1.2 },        // Belakang
    B: { x: 0, y: 0 },           // Tampak depan (pipi/bibir)
    L: { x: 0, y: Math.PI },     // Dari arah lidah / palatum
    M: { x: 0, y: 1.2 }          // Permukaan depan menuju tengah rahang
  };

  const r = rotations[surface];

  // Animasi rotasi (pakai GSAP kalau ada)
  if (window.gsap) {
    gsap.to(gigiModel.rotation, {
      x: r.x,
      y: r.y,
      duration: 1.2,
      ease: "power2.out"
    });
  } else {
    gigiModel.rotation.set(r.x, r.y, 0);
  }
});

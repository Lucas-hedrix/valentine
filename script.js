document.addEventListener("DOMContentLoaded", () => {
  const revealBtn = document.getElementById("revealBtn");
  const hiddenMessage = document.getElementById("hiddenMessage");

  revealBtn.addEventListener("click", () => {
    hiddenMessage.classList.add("show");
    revealBtn.style.display = "none";
    createHeartExplosion();
  });

  // Floating Hearts Animation BACKGROUND
  function createFloatingHeart() {
    const heart = document.createElement("div");
    heart.innerHTML = "❤️";
    heart.classList.add("floating-heart");
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = Math.random() * 3 + 2 + "s";
    heart.style.opacity = Math.random();
    heart.style.fontSize = Math.random() * 20 + 10 + "px";

    document.body.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 5000);
  }

  setInterval(createFloatingHeart, 300);

  // Heart Explosion
  function createHeartExplosion() {
    for (let i = 0; i < 30; i++) {
      const heart = document.createElement("div");
      heart.innerHTML = "💖";
      heart.style.position = "absolute";
      heart.style.left = "50%";
      heart.style.top = "50%";
      heart.style.transform = "translate(-50%, -50%)";
      heart.style.fontSize = Math.random() * 30 + 10 + "px";
      heart.style.transition = "all 1s ease-out";
      heart.style.zIndex = "100";

      document.body.appendChild(heart);

      setTimeout(() => {
        const x = (Math.random() - 0.5) * window.innerWidth;
        const y = (Math.random() - 0.5) * window.innerHeight;
        heart.style.transform = `translate(${x}px, ${y}px)`;
        heart.style.opacity = "0";
      }, 50);

      setTimeout(() => {
        heart.remove();
      }, 1050);
    }
  }
});

function mouseFinger() {
  document.querySelectorAll(".mouseFinger").forEach((slider) => {
    let isDown = false;
    let startX = 0;
    let lastStep = 0;

    const stepSize = 40;

    const step = slider.querySelector("figure").offsetWidth;

    slider.addEventListener("mousedown", (e) => {
      isDown = true;
      startX = e.pageX;
      lastStep = 0;
    });

    window.addEventListener("mouseup", () => {
      isDown = false;
    });

    slider.addEventListener("mousemove", (e) => {
      if (!isDown) return;

      e.preventDefault();

      const distance = startX - e.pageX;
      const currentStep = Math.trunc(distance / stepSize);
      const difference = currentStep - lastStep;

      if (difference !== 0) {
        slider.scrollBy({
          left: difference * step,
          behavior: "instant",
        });

        lastStep = currentStep;
      }
    });
  });
}

// INIT -------->
document.addEventListener("astro:page-load", () => {
  mouseFinger();
  console.log("mouseFinger() is initialized!");
});

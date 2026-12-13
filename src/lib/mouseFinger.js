function mouseFinger() {
  const sliders = document.querySelectorAll(".mouseFinger");
  if (!sliders) return;

  sliders.forEach((slider) => {
    let isDown = false;
    let isDragging = false;
    let startX;
    let scrollLeft;

    slider.addEventListener("mousedown", (e) => {
      if (e.button !== 0) return;

      isDown = true;
      isDragging = false;
      startX = e.pageX;
      scrollLeft = slider.scrollLeft;
    });

    document.addEventListener("mouseup", () => {
      isDown = false;
    });

    document.addEventListener("mousemove", (e) => {
      if (!isDown) return;

      const distance = e.pageX - startX;

      if (Math.abs(distance) > 5) {
        isDragging = true;
      }

      if (!isDragging) return;

      e.preventDefault();
      slider.scrollLeft = scrollLeft - distance;
    });

    slider.addEventListener(
      "click",
      (e) => {
        if (!isDragging) return;

        e.preventDefault();
        e.stopPropagation();
        isDragging = false;
      },
      true,
    );
  });
}

// INIT -------->
document.addEventListener("astro:page-load", () => {
  mouseFinger();
  console.log("👉 mouseFinger()");
});

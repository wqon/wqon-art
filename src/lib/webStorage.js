function webStorage() {
  // #setHandMode memory
  const handmode = document.querySelector("#setHandMode");
  if (!handmode) return;
  handmode.checked = localStorage.getItem("handmode") === "left";
  handmode.addEventListener("change", () => {
    localStorage.setItem("handmode", handmode.checked ? "left" : "right");
    console.log(
      handmode.checked
        ? "You’re left-handed! Okay."
        : "Right-handed? Very well!",
    );
  });

  // #Switch name="switch" memory
  const gridcar = document.querySelectorAll("input[name='switch']");
  if (!gridcar) return;
  gridcar.forEach((e) => {
    if (localStorage.getItem("galleryLayout")) {
      if (e.id.startsWith("Grid-")) {
        e.checked = localStorage.getItem("galleryLayout") === "grid";
      }
      if (e.id.startsWith("Carousel-")) {
        e.checked = localStorage.getItem("galleryLayout") === "carousel";
      }
    }
    e.addEventListener("change", () => {
      localStorage.setItem(
        "galleryLayout",
        e.id.startsWith("Grid-") ? "grid" : "carousel",
      );
      console.log(
        e.id.startsWith("Grid-")
          ? "You prefer classic grid? Noted!"
          : "You prefer compact carousel? Noted!",
      );
    });
  });

  // #Switch name="info" memory
  const info = document.querySelectorAll("input[name='info']");
  if (!info) return;
  info.forEach((e) => {
    if (localStorage.getItem("captions")) {
      if (e.id.startsWith("InfoON-")) {
        e.checked = localStorage.getItem("captions") === "off";
      }
      if (e.id.startsWith("InforOFF-")) {
        e.checked = localStorage.getItem("captions") === "on";
      }
    }
    e.addEventListener("change", () => {
      localStorage.setItem(
        "captions",
        e.id.startsWith("InfoON-") ? "off" : "on",
      );
      console.log(
        e.id.startsWith("InfoON-")
          ? "Captions turned off, saved."
          : "Captions turned on, saved.",
      );
    });
  });
}

// INIT -------->
document.addEventListener("astro:page-load", () => {
  webStorage();
  console.log("💾 webStorage()");
});

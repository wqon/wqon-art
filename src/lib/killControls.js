function killControls() {
  const videos = document.querySelectorAll("video");
  if (videos) {
    videos.forEach((video) => {
      video.removeAttribute("controls");
    });
  }
}

// INIT --------
document.addEventListener("astro:page-load", () => {
  killControls();
  console.log("▶️ killControls()");
});

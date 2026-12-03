function noDrag() {
  document.addEventListener("dragstart", function (event) {
    event.preventDefault();
  });
}

// INIT -------->
document.addEventListener("astro:page-load", () => {
  noDrag();
  console.log("noDrag() is initialized!");
});

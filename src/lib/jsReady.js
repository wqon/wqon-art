function jsReady() {
  document.querySelector("html").classList.add("jsReady");
}

// INIT -------->
document.addEventListener("astro:page-load", () => {
  jsReady();
  console.log("jsReady() is initialized!");
});

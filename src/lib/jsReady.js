function jsReady() {
  document.querySelector("html").classList.add("js-ready");
}

// INIT -------->
document.addEventListener("astro:page-load", () => {
  jsReady();
  console.log("jsReady() is initialized!");
});

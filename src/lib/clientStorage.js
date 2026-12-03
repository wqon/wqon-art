function clientStorage() {
  // #setHandMode memory
  const handmode = document.querySelector("#setHandMode");
  handmode.checked = localStorage.getItem("handmodeLeft") === "true";

  handmode.addEventListener("change", () => {
    console.log("Hand Mode setting saved.");
    localStorage.setItem("handmodeLeft", handmode.checked);
  });
}

// INIT -------->
document.addEventListener("astro:page-load", () => {
  clientStorage();
  console.log("clientStorage() is initialized!");
});

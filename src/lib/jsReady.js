function jsReady() {
  document.documentElement.classList.add("jsReady");
}

setTimeout(() => {
  console.log("Hi there! 🐉");
}, 1000);
setTimeout(() => {
  console.log("Welcome to the WQON universe, haha.");
}, 3000);
setTimeout(() => {
  console.log("I hope you’ll enjoy your visit! ^...^");
}, 6000);

// INIT -------->
document.addEventListener("astro:page-load", () => {
  jsReady();
  console.log("🤖 jsReady()");
});

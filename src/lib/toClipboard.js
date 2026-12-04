function toClipboard() {
  document.addEventListener("click", (e) => {
    const item = e.target.closest("[data-clipboard]");

    if (!item) return;

    navigator.clipboard.writeText(item.dataset.clipboard);
  });
}

// INIT -------->
document.addEventListener("astro:page-load", () => {
  toClipboard();
  console.log("toClipboard() is initialized!");
});

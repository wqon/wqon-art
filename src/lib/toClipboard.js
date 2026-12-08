function toClipboard() {
  document.addEventListener("click", (e) => {
    const item = e.target.closest("[data-clipboard]");

    if (!item) return;

    navigator.clipboard.writeText(item.dataset.clipboard);

    item.classList.add("copied");
    console.log(`Copied: ${item.dataset.clipboard}`);

    setTimeout(() => {
      item.classList.remove("copied");
    }, 1000);
  });
}

// INIT -------->
document.addEventListener("astro:page-load", () => {
  toClipboard();
  console.log("toClipboard() is initialized!");
});

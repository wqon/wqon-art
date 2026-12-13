function toClipboard(e) {
  const item = e.target.closest("[data-clipboard]");
  if (!item) return;

  navigator.clipboard
    .writeText(item.dataset.clipboard)
    .then(() => {
      item.classList.add("copied");
      console.log(`Copied: ${item.dataset.clipboard}`);

      setTimeout(() => {
        item.classList.remove("copied");
      }, 1000);
    })
    .catch((error) => {
      console.error("Copy failed:", error);
    });
}

// INIT -------->
document.addEventListener("click", toClipboard);
console.log("📋 toClipboard()");

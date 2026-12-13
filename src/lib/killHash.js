function killHash() {
  if (location.hash.length <= 1) {
    history.replaceState(
      null,
      document.title,
      location.pathname + location.search,
    );
  }
}

// INIT -------->
window.addEventListener("hashchange", killHash);

document.addEventListener("astro:page-load", () => {
  killHash();
  console.log("🔪 killHash()");
});

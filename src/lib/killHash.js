function killHash() {
  if (location.hash.length <= 1) {
    history.replaceState(
      null,
      document.title,
      location.pathname + location.search,
    );
  }

  window.addEventListener("hashchange", killHash);
}

// INIT -------->
document.addEventListener("astro:page-load", () => {
  killHash();
  console.log("killHash() is initialized!");
});

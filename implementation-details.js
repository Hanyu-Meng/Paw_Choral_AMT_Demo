(() => {
  function revealTopic(hash) {
    const target = document.getElementById(hash.replace(/^#/, ""));
    if (target?.matches("details.implementation-topic")) target.open = true;
  }

  document.addEventListener("click", (event) => {
    const link = event.target.closest?.('a[href^="#implementation-"]');
    if (link) revealTopic(link.hash);
  });
  window.addEventListener("hashchange", () => revealTopic(window.location.hash));
  revealTopic(window.location.hash);
})();

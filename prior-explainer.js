(() => {
  for (const root of document.querySelectorAll("[data-prior-explainer]")) {
    const tablist = root.querySelector(".prior-tabs");
    const tabs = [...tablist.querySelectorAll("button")];
    const panels = tabs.map((tab) => document.getElementById(tab.getAttribute("aria-controls")));
    tablist.setAttribute("role", "tablist");

    function select(index, focus = false) {
      tabs.forEach((tab, i) => {
        tab.setAttribute("role", "tab");
        tab.setAttribute("aria-selected", String(i === index));
        tab.tabIndex = i === index ? 0 : -1;
        panels[i].setAttribute("role", "tabpanel");
        panels[i].hidden = i !== index;
      });
      if (focus) tabs[index].focus();
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => select(index));
      tab.addEventListener("keydown", (event) => {
        let next;
        if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
        if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
        if (event.key === "Home") next = 0;
        if (event.key === "End") next = tabs.length - 1;
        if (next !== undefined) {
          event.preventDefault();
          select(next, true);
        }
      });
    });
    select(0);
  }
})();

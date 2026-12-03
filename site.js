const menu = document.getElementById("menu");
menu.hidden = false;
menu.addEventListener("click", () => {
  menu.setAttribute(
    "aria-expanded",
    menu.getAttribute("aria-expanded") !== "true",
  );
});

const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
function selectTab(active) {
  for (const tab of tabs) {
    tab.setAttribute("aria-selected", tab === active);
    tab.tabIndex = tab === active ? 0 : -1;
    document.getElementById(tab.getAttribute("aria-controls")).hidden =
      tab !== active;
  }
}
for (const [index, tab] of tabs.entries()) {
  tab.parentElement.hidden = false;
  tab.addEventListener("click", () => selectTab(tab));
  tab.addEventListener("keydown", (event) => {
    const next = {
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    selectTab(tabs[next]);
    tabs[next].focus();
  });
}

for (const example of document.querySelectorAll(".example")) {
  const code = example.querySelector("code");
  const button = document.createElement("button");
  button.setAttribute("aria-live", "polite");
  button.textContent = "Copy";
  example.querySelector(".label").appendChild(button);
  let timer;
  button.addEventListener("click", async () => {
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(code.textContent);
      button.textContent = "Copied";
    } catch {
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.selectAllChildren(code);
      button.textContent = "Selected";
    }
    timer = setTimeout(() => {
      button.textContent = "Copy";
    }, 1800);
  });
}

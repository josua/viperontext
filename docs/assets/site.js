/* SPDX-License-Identifier: MIT */
(() => {
  "use strict";

  const data = document.querySelector("#example-data");
  const tabs = [...document.querySelectorAll("[role='tab'][data-example]")];
  const tabList = document.querySelector(".example-tabs");
  const panel = document.querySelector("#example-panel");
  const code = document.querySelector("#example-code");
  const filename = document.querySelector("#example-filename");
  const download = document.querySelector("#example-download");
  const copy = document.querySelector("#copy-example");
  const status = document.querySelector("#copy-status");
  if (!data || !tabList || !panel || !code || !filename || !download || !copy || !status) return;

  let examples;
  try { examples = JSON.parse(data.textContent); } catch { return; }
  let selected = tabs.find(tab => tab.getAttribute("aria-selected") === "true")?.dataset.example;
  let revision = 0;

  function showExample(id, focus = false) {
    const example = examples[id];
    if (!example || typeof example.text !== "string") return;
    selected = id;
    revision += 1;
    const lines = example.text.replace(/\n$/, "").split("\n");
    const content = document.createDocumentFragment();
    for (const [index, text] of lines.entries()) {
      const line = document.createElement("span");
      line.className = "code-line";
      const match = text.match(/^(\s*)([^:#\n]+)(:)(.*)$/);
      if (match) {
        line.append(document.createTextNode(match[1]));
        const key = document.createElement("span");
        key.className = index === 0 ? "token-header" : "token-key";
        key.textContent = match[2];
        line.append(key, document.createTextNode(match[3] + match[4]));
      } else {
        line.textContent = text;
      }
      content.append(line);
    }
    code.replaceChildren(content);
    code.parentElement.scrollTop = 0;
    filename.textContent = example.file;
    download.href = "assets/examples/" + example.file;
    download.download = example.file;
    for (const tab of tabs) {
      const active = tab.dataset.example === id;
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
      if (active) {
        panel.setAttribute("aria-labelledby", tab.id);
        if (focus) tab.focus();
      }
    }
    for (const name of ["task", "reference", "check"]) {
      const target = document.querySelector("#example-" + name);
      if (target) target.textContent = example[name];
    }
    status.textContent = "";
  }

  for (const [index, tab] of tabs.entries()) {
    tab.addEventListener("click", () => showExample(tab.dataset.example));
    tab.addEventListener("keydown", (event) => {
      let next;
      if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
      else if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = tabs.length - 1;
      else return;
      event.preventDefault();
      showExample(tabs[next].dataset.example, true);
    });
  }

  copy.addEventListener("click", async () => {
    const currentRevision = revision;
    const example = examples[selected];
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(example.text);
      if (currentRevision === revision) status.textContent = "Copied " + example.file + ".";
    } catch {
      if (currentRevision !== revision) return;
      code.parentElement.focus();
      const range = document.createRange();
      range.selectNodeContents(code);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
      status.textContent = "Automatic copy is unavailable. The example is selected; copy it with your browser.";
    }
  });

  showExample(selected);
  tabList.hidden = false;
  copy.hidden = false;
})();

"use strict";

(() => {
  const dialog = document.getElementById("privacy-dialog");
  const openLink = document.getElementById("privacy-open");
  const body = document.getElementById("privacy-body");
  const eyebrow = document.getElementById("privacy-eyebrow");
  const closeButton = dialog.querySelector(".privacy-close");
  const langButtons = [...dialog.querySelectorAll(".privacy-lang button[data-lang]")];
  const sections = {
    ru: document.getElementById("privacy-content-ru"),
    en: document.getElementById("privacy-content-en")
  };

  function siteLanguage() {
    return document.documentElement.lang === "en" ? "en" : "ru";
  }

  function setDialogLanguage(lang) {
    const english = lang === "en";
    sections.ru.hidden = english;
    sections.en.hidden = !english;
    dialog.setAttribute("aria-labelledby", english ? "privacy-title-en" : "privacy-title-ru");
    eyebrow.textContent = english ? "LEGAL" : "ДОКУМЕНТЫ";
    closeButton.setAttribute("aria-label", english ? "Close" : "Закрыть");
    langButtons.forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.lang === (english ? "en" : "ru")));
    });
    body.scrollTop = 0;
  }

  function openDialog(lang = siteLanguage()) {
    setDialogLanguage(lang);
    if (!dialog.open) dialog.showModal();
  }

  openLink.addEventListener("click", event => {
    event.preventDefault();
    openDialog(siteLanguage());
  });

  langButtons.forEach(button => {
    button.addEventListener("click", () => {
      setDialogLanguage(button.dataset.lang);
    });
  });

  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    const outside =
      event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom;
    if (outside) dialog.close();
  });

  dialog.addEventListener("close", () => {
    if (location.hash === "#privacy" && location.protocol !== "file:") {
      history.replaceState(null, "", location.pathname + location.search);
    }
  });

  document.addEventListener("akaio-language-change", () => {
    setDialogLanguage(siteLanguage());
  });

  function checkHash() {
    if (location.hash === "#privacy") openDialog(siteLanguage());
  }

  window.addEventListener("hashchange", checkHash);
  checkHash();
})();

(() => {
  const captions = [...document.querySelectorAll("[data-zh]")].map(el=>[el, el.textContent]);
  const labels = [...document.querySelectorAll("[data-zh-label]")].map(el=>[el,el.getAttribute("aria-label")]);
  const languageButtons = document.querySelectorAll("[data-lang]");
  function localize(language) {
    const zh = language === "zh";
    document.documentElement.lang = zh ? "zh-Hant" : "en";
    document.title = zh ? "Riftline · 38 項功能總覽" : "Riftline · 38 features";
    captions.forEach(([el,en])=>{el.textContent = zh ? el.dataset.zh : en});
    labels.forEach(([el,en])=>el.setAttribute("aria-label",zh ? el.dataset.zhLabel : en));
    document.querySelector(".zh-only").hidden = !zh;
    languageButtons.forEach(btn=>btn.setAttribute("aria-pressed",String(btn.dataset.lang===language)));
  }
  languageButtons.forEach(btn=>btn.addEventListener("click",()=>localize(btn.dataset.lang)));
})();

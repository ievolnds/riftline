(() => {
  "use strict";
  const scenes = {
    0: {
      en:["01 / Rift draft","Demo draft with Lux versus Zed, rune presets and item builds"],
      zh:["01 / 峽谷選角","模擬拉克絲對上劫，顯示符文預設與裝備路線"]
    },
    11: {
      en:["12 / Lane matchups","Lane rankings with a sample Diana and Zed matchup"],
      zh:["12 / 分路對位","分路排行與黛安娜對劫的對位比較"]
    },
    13: {
      en:["14 / Champion guide","Champion guide with rune and item recommendations"],
      zh:["14 / 英雄攻略","英雄攻略頁中的符文與裝備建議"]
    },
    10: {
      en:["11 / Match recap","Fictional match report with both teams, scores and awards"],
      zh:["11 / 賽後回顧","虛構比賽的雙方隊伍、單場評分與獎項"]
    }
  };
  let language = "en";
  let selected = "0";
  const captions = [...document.querySelectorAll("[data-zh]")].map(el=>[el, el.textContent]);
  const labels = [...document.querySelectorAll("[data-zh-label]")].map(el=>[el,el.getAttribute("aria-label")]);
  const frame = document.querySelector(".frame");
  const image = frame.querySelector("img");
  const languageButtons = document.querySelectorAll("[data-lang]");
  const sceneButtons = document.querySelectorAll("[data-scene]");
  const hudButtons = [...document.querySelectorAll("[data-hud]")];
  const feedButtons = [...document.querySelectorAll("[data-feed]")];
  const examplePanels = [...document.querySelectorAll("[data-messages]")];
  const hudLink = document.querySelector(".hudimage");
  let selectedPanel = hudButtons[0];
  function showPanel(button) {
    selectedPanel = button;
    const path = "./shots/" + language + "-" + button.dataset.hud + ".png";
    hudLink.href = path;
    const picture = hudLink.querySelector("img");
    picture.alt = button.querySelector("b").textContent;
    picture.src = path;
    hudButtons.forEach(b=>b.setAttribute("aria-pressed",String(b===button)));
  }
  hudButtons.forEach(b=>b.addEventListener("click",()=>showPanel(b)));
  feedButtons.forEach(b=>b.addEventListener("click",()=>{
    feedButtons.forEach(item=>item.setAttribute("aria-pressed",String(item===b)));
    examplePanels.forEach(el=>el.hidden = el.dataset.messages !== b.dataset.feed);
  }));
  function preview() {
    const [name, alt] = scenes[selected][language];
    const path = "./shots/" + language + "-" + selected + ".jpg";
    frame.setAttribute("href", path);
    image.alt = alt;
    image.setAttribute("src",path);
    document.getElementById("scene-label").textContent = name;
    sceneButtons.forEach(btn=>btn.setAttribute("aria-pressed",String(btn.dataset.scene===selected)));
  }
  function localize(value) {
    language = value;
    const zh = language === "zh";
    document.documentElement.lang = zh ? "zh-Hant" : "en";
    document.title = zh ? "Riftline · 英雄聯盟輔助工具" : "Riftline · League of Legends companion";
    captions.forEach(([el,en])=>{el.textContent = zh ? el.dataset.zh : en});
    labels.forEach(([el,en])=>el.setAttribute("aria-label",zh ? el.dataset.zhLabel : en));
    document.querySelector(".zh-only").hidden = !zh;
    languageButtons.forEach(btn=>btn.setAttribute("aria-pressed",String(btn.dataset.lang===language)));
    preview();
    showPanel(selectedPanel);
    const id = window.location.hash.slice(1);
    if (["overview","live","review","privacy","terms"].includes(id)) {
      document.getElementById(id).scrollIntoView();
    }
  }
  languageButtons.forEach(btn=>btn.addEventListener("click",()=>localize(btn.dataset.lang)));
  sceneButtons.forEach(btn=>btn.addEventListener("click",()=>{
    selected = btn.dataset.scene;
    preview();
  }));
})();

const storageKey = "reading-review-language";
const toggle = document.querySelector(".language-toggle");
const reviews = [...document.querySelectorAll(".reading-entry article[lang]")];
let language = "zh-Hans";

function readPreference() {
  try {
    return localStorage.getItem(storageKey) === "en" ? "en" : "zh-Hans";
  } catch {
    return language;
  }
}

function showLanguage(preference) {
  language = preference;
  const isEnglish = language === "en";
  toggle.textContent = isEnglish ? "中文" : "English";
  toggle.lang = isEnglish ? "zh-Hans" : "en";
  toggle.setAttribute("aria-label", isEnglish ? "切换影评和书评为中文" : "Read reviews in English");

  for (const review of reviews) {
    review.hidden = review.lang !== language;
    if (!review.hidden) {
      document.documentElement.lang = language;
      document.title = `${review.querySelector("h1").textContent} · Reading / Essay · Yunhan Zhong`;
    }
  }
}

toggle.addEventListener("click", () => {
  const nextLanguage = language === "en" ? "zh-Hans" : "en";
  showLanguage(nextLanguage);
  try {
    localStorage.setItem(storageKey, nextLanguage);
  } catch {
    // Switching still works on this page if the browser blocks storage.
  }
});

window.addEventListener("pageshow", () => showLanguage(readPreference()));
window.addEventListener("storage", (event) => {
  if (event.key === storageKey) {
    showLanguage(readPreference());
  }
});

showLanguage(readPreference());
toggle.hidden = false;

const languageBtn = document.getElementById("languageBtn")
const languageDropdown = document.getElementById("languageDropdown")
const currentLang = document.getElementById("currentLang")
const languageOptions = document.querySelectorAll(".language-option")
const navLinks = document.querySelectorAll(".nav-link")
const pages = document.querySelectorAll(".page")

// Set language and update content
function setLanguage(lang) {
  const elements = document.querySelectorAll("[data-i18n]")
  elements.forEach((element) => {
    const key = element.getAttribute("data-i18n")
    if (window.translations[lang][key]) {
      element.innerHTML = window.translations[lang][key]
    }
  })

  document.documentElement.lang = lang

  // Update media content after language change
  document.querySelectorAll(".image-item").forEach((item) => {
    const mediaId = item.getAttribute("data-media-id")
    const mediaContent = item
      .closest(".guide-section")
      ?.querySelector(".media-content")
    if (
      mediaContent &&
      mediaContent.getAttribute("data-media-id") === mediaId
    ) {
      mediaContent.innerHTML = item.innerHTML
    }
  })
}

// Page Navigation
navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault()
    const pageId = link.getAttribute("data-page")

    // Update active page
    pages.forEach((page) => page.classList.remove("active"))
    document.getElementById(pageId).classList.add("active")

    // Update active nav link
    navLinks.forEach((nav) => nav.classList.remove("active"))
    link.classList.add("active")

    // Store current page in localStorage
    localStorage.setItem("currentPage", pageId)
  })
})

// Image Click Handler for Guide Section
document.querySelectorAll(".image-item").forEach((item) => {
  item.addEventListener("click", () => {
    const mediaId = item.getAttribute("data-media-id")
    const mediaContent = item
      .closest(".guide-section")
      .querySelector(".media-content")
    mediaContent.setAttribute("data-media-id", mediaId)
    mediaContent.innerHTML = item.innerHTML
  })
})

// Toggle dropdown visibility
languageBtn.addEventListener("click", () => {
  languageDropdown.classList.toggle("show")
})

// Handle language selection
languageOptions.forEach((option) => {
  option.addEventListener("click", () => {
    const lang = option.getAttribute("data-lang")
    setLanguage(lang)
    languageOptions.forEach((opt) => opt.classList.remove("active"))
    option.classList.add("active")
    currentLang.innerHTML = option.innerHTML
    languageDropdown.classList.remove("show")
    // Store selected language in localStorage
    localStorage.setItem("selectedLanguage", lang)
  })
})

// Close dropdown when clicking outside
document.addEventListener("click", (e) => {
  if (!languageBtn.contains(e.target) && !languageDropdown.contains(e.target)) {
    languageDropdown.classList.remove("show")
  }
})

// Scroll to Top Button
const scrollToTopBtn = document.getElementById("scrollToTopBtn")
window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    scrollToTopBtn.style.display = "block"
  } else {
    scrollToTopBtn.style.display = "none"
  }
})
scrollToTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" })
})

// Initialize page and language
const savedPage = localStorage.getItem("currentPage") || "home"
const savedLang = localStorage.getItem("selectedLanguage") || "vi"

pages.forEach((page) => page.classList.remove("active"))
document.getElementById(savedPage).classList.add("active")
navLinks.forEach((nav) => {
  nav.classList.toggle("active", nav.getAttribute("data-page") === savedPage)
})
setLanguage(savedLang)
languageOptions.forEach((opt) => {
  opt.classList.toggle("active", opt.getAttribute("data-lang") === savedLang)
})
currentLang.innerHTML = document.querySelector(
  `.language-option[data-lang="${savedLang}"]`
).innerHTML

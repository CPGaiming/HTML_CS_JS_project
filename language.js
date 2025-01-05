// language.js

// Function to change language based on the dropdown selection
function toggleLanguage() {
    const selectedLang = document.getElementById("languageSelect").value;
    localStorage.setItem("language", selectedLang); // Save language in localStorage
    console.log(`Language changed to: ${selectedLang}`); // Debugging log
    updatePageContent(); // Update page content with new language
}

// Function to update content based on selected language
function updatePageContent() {
    const pageName = getPageName();  // Get current page name without file extension
    const lang = localStorage.getItem("language") || 'ka';  // Default to Georgian if no language selected
    console.log(`Loading translations for page: ${pageName}, Language: ${lang}`); // Debugging log

    // Fetch the corresponding JSON translation file from the same folder
    fetch(`translations-${pageName}.json`)
        .then(response => {
            if (!response.ok) {
                throw new Error(`File not found: translations-${pageName}.json`);
            }
            return response.json();
        })
        .then(translations => {
            const langData = translations[pageName][lang];

            // Update text content of elements with data-translate attribute
            document.querySelectorAll("[data-translate]").forEach(element => {
                const key = element.getAttribute("data-translate");
                if (langData[key]) {
                    element.textContent = langData[key];  // Change text
                    console.log(`Translated ${key}: ${langData[key]}`); // Debugging log
                } else {
                    console.warn(`Missing translation for: ${key}`); // Warn for missing translations
                }
            });
        })
        .catch(error => {
            console.error(error);
        });
}

// Function to extract page name from the current URL (without file extension)
function getPageName() {
    const path = window.location.pathname;
    const pageName = path.substring(path.lastIndexOf("/") + 1, path.lastIndexOf("."));
    console.log(`Page name extracted: ${pageName}`); // Debugging log
    return pageName;
}

// Initialize the page content on load
document.addEventListener("DOMContentLoaded", () => {
    updatePageContent();  // Load content with current language
});



function toggleLanguage() {
    const selectedLang = document.getElementById("languageSelect").value;
    localStorage.setItem("language", selectedLang); // ენის ლოკალურად შენახვა
    console.log(`Language changed to: ${selectedLang}`); 
    updatePageContent(); 
}


function updatePageContent() {
    const pageName = getPageName();  
    const lang = localStorage.getItem("language") || 'ka';  
    console.log(`Loading translations for page: ${pageName}, Language: ${lang}`); 


    fetch(`translations-${pageName}.json`)
        .then(response => {
            if (!response.ok) {
                throw new Error(`File not found: translations-${pageName}.json`);
            }
            return response.json();
        })
        .then(translations => {
            const langData = translations[pageName][lang];

            
            document.querySelectorAll("[data-translate]").forEach(element => {
                const key = element.getAttribute("data-translate");
                if (langData[key]) {
                    element.textContent = langData[key];  
                    console.log(`Translated ${key}: ${langData[key]}`); 
                } else {
                    console.warn(`Missing translation for: ${key}`); 
                }
            });
        })
        .catch(error => {
            console.error(error);
        });
}


function getPageName() {
    const path = window.location.pathname;
    const pageName = path.substring(path.lastIndexOf("/") + 1, path.lastIndexOf("."));
    console.log(`Page name extracted: ${pageName}`); 
    return pageName;
}


document.addEventListener("DOMContentLoaded", () => {
    updatePageContent();  
});

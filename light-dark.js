document.addEventListener("DOMContentLoaded", () => {
    const modeToggle = document.getElementById("mode-toggle");

    // Check for previously saved mode
    const savedMode = localStorage.getItem("theme");
    if (savedMode === "dark") {
        document.body.classList.add("dark-mode");
        modeToggle.textContent = "Light Mode";
    }

    // Toggle light and dark modes
    modeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");

        // Save preference to localStorage
        if (document.body.classList.contains("dark-mode")) {
            localStorage.setItem("theme", "dark");
            modeToggle.textContent = "Light Mode";
        } else {
            localStorage.setItem("theme", "light");
            modeToggle.textContent = "Dark Mode";
        }
    });
});

{/* <button id="darkModeToggle" class="p-2 bg-gray-300">Toggle Dark Mode</button>


document.getElementById("darkModeToggle").addEventListener("click", function() {
    document.body.classList.toggle("bg-black");
    document.body.classList.toggle("text-white");
}); */}

document.addEventListener("DOMContentLoaded", function () {
    const toggleButton = document.getElementById("dark-mode-toggle");
    const root = document.documentElement; // Apply to <html>

    // Check LocalStorage for saved mode
    if (localStorage.getItem("darkMode") === "enabled") {
        root.classList.add("dark-mode");
        toggleButton.textContent = "🌞"; // Sun icon
    }

    toggleButton.addEventListener("click", function () {
        root.classList.toggle("dark-mode");

        if (root.classList.contains("dark-mode")) {
            localStorage.setItem("darkMode", "enabled");
            toggleButton.textContent = "🌞";
        } else {
            localStorage.setItem("darkMode", "disabled");
            toggleButton.textContent = "🌙";
        }
    });
});
// toggle

document.addEventListener("DOMContentLoaded", function () {
    const projects = document.querySelectorAll(".project-card");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("opacity-100", "translate-y-0");
            }
        });
    }, { threshold: 0.2 });

    projects.forEach((project) => {
        project.classList.add("opacity-0", "translate-y-4", "transition-all", "duration-500");
        observer.observe(project);
    });
});


document.addEventListener("DOMContentLoaded", function () {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    filterButtons.forEach((button) => {
        button.addEventListener("click", function () {
            const category = this.getAttribute("data-category");

            // Update button styles
            filterButtons.forEach(btn => btn.classList.remove("bg-blue-500", "text-white"));
            this.classList.add("bg-blue-500", "text-white");

            // Show/hide projects
            projectCards.forEach((card) => {
                if (category === "all" || card.getAttribute("data-category") === category) {
                    card.classList.remove("hidden");
                } else {
                    card.classList.add("hidden");
                }
            });
        });
    });
});


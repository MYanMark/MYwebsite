const navbar = document.getElementById("navbar");

navbar.innerHTML = `
    <a class="skip-link" href="#main-content">Skip to content</a>
    <header class="site-header">
        <div class="site-container header-inner">
            <a class="brand" href="myhome.html" aria-label="Meng Yan, home">
                <span class="brand-mark" aria-hidden="true">MY</span>
                <span>Meng Yan</span>
            </a>
            <button type="button" class="menu-toggle button" aria-expanded="false" aria-controls="site-nav">
                <span class="menu-icon" aria-hidden="true"></span> Menu
            </button>
            <nav id="site-nav" class="site-nav" aria-label="Main navigation">
                <a href="myhome.html">Home</a>
                <a href="portfolio.html">Projects</a>
                <a href="about.html">About</a>
            </nav>
            <a class="button button-primary header-contact" href="contact.html">Contact</a>
        </div>
    </header>
`;

navbar.querySelector(".skip-link").href = new URL("#main-content", location.href);
const currentPage = location.pathname.split("/").pop() || "myhome.html";
const isProject = document.body.id === "project-page";
const activePage = isProject ? "portfolio.html" : currentPage;

for (const link of navbar.querySelectorAll(".site-nav a, .header-contact")) {
    if (link.getAttribute("href") === activePage) {
        link.setAttribute("aria-current", currentPage === activePage ? "page" : "true");
    }
}

const toggle = navbar.querySelector(".menu-toggle");
toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
});

navbar.addEventListener("keydown", event => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
    }
});

const caseLinks = document.querySelectorAll(".case-index a");

if (caseLinks.length) {
    const markCurrentCase = () => {
        for (const link of caseLinks) {
            if (link.hash === location.hash) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }
        }
    };

    markCurrentCase();
    window.addEventListener("hashchange", markCurrentCase);
}

if (isProject && typeof projects !== "undefined") {
    const projectIndex = projects.findIndex(project => new URL(project.link, document.baseURI).pathname === location.pathname);

    if (projectIndex !== -1 && projects.length > 1) {
        const projectNav = document.createElement("nav");
        projectNav.className = "project-nav";
        projectNav.setAttribute("aria-label", "Project navigation");

        const previous = projects[(projectIndex - 1 + projects.length) % projects.length];
        const next = projects[(projectIndex + 1) % projects.length];
        for (const [project, label, arrow] of [[previous, "Previous project", "←"], [next, "Next project", "→"]]) {
            const link = document.createElement("a");
            link.className = "button project-arrow";
            link.href = project.link;
            link.title = label + ": " + project.title;
            link.setAttribute("aria-label", link.title);
            link.textContent = arrow;
            projectNav.append(link);
        }
        document.getElementById("main-content").append(projectNav);
    }
}

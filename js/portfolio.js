const portfolioContainer = document.getElementById("portfolio-container");

const featuredLink = document.querySelector("[data-featured-project]")?.getAttribute("href");

for (const project of projects.filter(project => project.link !== featuredLink)) {
    const card = document.createElement("article");
    card.className = "project-card panel";
    if (project.image) {
        const image = document.createElement("img");
        image.className = "project-image";
        image.src = project.image;
        image.alt = "";
        image.loading = "lazy";
        card.append(image);
    }

    const copy = document.createElement("div");
    copy.className = "project-card-copy";
    const category = document.createElement("p");
    category.className = "card-label";
    category.textContent = project.category;
    const title = document.createElement("h3");
    const link = document.createElement("a");
    link.href = project.link;
    link.textContent = project.title;
    title.append(link);
    const description = document.createElement("p");
    description.textContent = project.description;
    copy.append(category, title, description);
    card.append(copy);
    portfolioContainer.append(card);
}

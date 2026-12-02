const aboutSwitch = document.querySelector(".about-switch");
const aboutButtons = [...aboutSwitch.querySelectorAll("button")];

function showAboutSection(selectedButton) {
    for (const button of aboutButtons) {
        const isSelected = button === selectedButton;
        button.setAttribute("aria-pressed", String(isSelected));
        const section = document.getElementById(button.getAttribute("aria-controls"));
        section.hidden = !isSelected;
    }
}

showAboutSection(aboutButtons[0]);
aboutSwitch.hidden = false;
aboutSwitch.addEventListener("click", event => {
    const button = event.target.closest("button");
    if (button) {
        showAboutSection(button);
    }
});

const homeBtn = document.getElementById("navhome");
const aboutBtn = document.getElementById("navabout");
const contactBtn = document.getElementById("navcontact");

const homeSection = document.getElementById("home");
const aboutSection = document.getElementById("about");
const contactSection = document.getElementById("contact");

function hideAllSections() {
    homeSection.style.display = "none";
    aboutSection.style.display = "none";
    contactSection.style.display = "none";
}

homeBtn.addEventListener("click", () => {
    hideAllSections();
    homeSection.style.display = "block";
});

aboutBtn.addEventListener("click", () => {
    hideAllSections();
    aboutSection.style.display = "block";
});

contactBtn.addEventListener("click", () => {
    hideAllSections();
    contactSection.style.display = "block";
});

let typed = new Typed('#element', {
    strings: ['Full-stack Developer'],
    typeSpeed: 60,
    backSpeed: 40,
    loop: true
});

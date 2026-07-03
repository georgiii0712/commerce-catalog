// routes.js

function renderPage(){

const hash =
window.location.hash || "#home";

const sections =
document.querySelectorAll(".page");

sections.forEach(section => {

section.style.display = "none";

});

const activePage =
document.querySelector(hash);

if(activePage){

activePage.style.display = "block";

}

}

window.addEventListener(
"hashchange",
renderPage
);

window.addEventListener(
"load",
renderPage
);
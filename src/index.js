import "./style.css";
import home from "./home";
import menu from "./menu";
import about from "./about";

const footer = document.createElement("footer");
footer.textContent="Pizza Boy";
document.body.appendChild(footer);
const content = document.querySelector("#content");
const ho = document.querySelector(".home");
const me = document.querySelector(".menu");
const ab = document.querySelector(".about");

const homePage = new home();
const MenuPage = new menu();
const AboutPage = new about();

window.onload= () => {
    homePage.render();
}

ho.addEventListener("click", () => { 
    content.innerHTML = "";
     homePage.render();});

    me.addEventListener("click", () => { 
    content.innerHTML = "";
    MenuPage.render();});

    
    ab.addEventListener("click", () => { 
    content.innerHTML = "";
    AboutPage.render();});
    
    




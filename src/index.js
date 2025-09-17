// alert('MEOW');
import indexImage from "./legendhasit.png"
import './styles.css'
import loadMenuContent from "./menu.js"
import loadAboutContent from "./about.js"
import loadContactContent from "./contact.js"

loadHomeContent();
initializeButtons();

function loadHomeContent(){
    const contentDiv = document.getElementById('content');
    contentDiv.innerHTML = '';
    const image = document.createElement('img');
    image.src = indexImage;

    const descOne = document.createElement('p');
    descOne.textContent = "Welcome to Legend Has It, Sacramento's first hi-fi listening bar, where music meets the art of sound. We offer an immersive experience for audiophiles and music lovers, celebrating the warmth of vinyl records and the richness of high-fidelity sound.";

    const descTwo = document.createElement('p');
    descTwo.textContent = "We curate a space where the ordinary becomes extraordinary. We don't just play sound; we make you feel it. Every beat, every conversation, every moment crafted to build something deeper, something unforgettable. It's not about passing the time; it's about engaging with the energy of the room, the people, and the music. We foster transformation in the quiet moments and connection in the noise. Here, the world slows down, and every interaction lingers, leaving you with something that stays with you long after the night ends.";

    contentDiv.appendChild(image);
    contentDiv.appendChild(descOne);
    contentDiv.appendChild(descTwo);

    // get currentButton
    const currButton = document.querySelector('.current-button');
    if (currButton){
        currButton.classList.remove('current-button');
    }
    const homeButton = document.getElementById("home-button");
    homeButton.classList.add('current-button');
}

function initializeButtons(){
    const homeButton = document.getElementById("home-button");
    homeButton.addEventListener('click', loadHomeContent);
    const menuButton = document.getElementById('menu-button');
    menuButton.addEventListener('click', loadMenuContent);
    const aboutButton = document.getElementById('about-button');
    aboutButton.addEventListener('click', loadAboutContent);
    const contactButton = document.getElementById('contact-button');
    contactButton.addEventListener('click', loadContactContent);
}
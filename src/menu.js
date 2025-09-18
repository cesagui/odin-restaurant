import loadBeerMenu from './menus/beer.js'
import loadCannedMenu from './menus/canned.js'
import loadWineMenu from './menus/wine.js'

export default function loadPageContent(){
    const contentDiv = document.getElementById('content');
    contentDiv.innerHTML = '';
    
    const drinkNav = document.createElement('nav');
    drinkNav.id = 'drink-nav';

    const beerButton = document.createElement('button');
    beerButton.id = 'beer-button';
    beerButton.textContent = 'BEER'
    beerButton.addEventListener('click', loadBeerMenu);
    drinkNav.appendChild(beerButton);

    const cannedButton = document.createElement('button');
    cannedButton.id = 'canned-button';
    cannedButton.textContent = 'CANNED'
    cannedButton.addEventListener('click', loadCannedMenu);
    drinkNav.appendChild(cannedButton);

    const wineButton = document.createElement('button');
    wineButton.id = 'wine-button';
    wineButton.textContent = 'WINE';
    wineButton.addEventListener('click', loadWineMenu);
    drinkNav.appendChild(wineButton);


    contentDiv.appendChild(drinkNav);

    const menuField = document.createElement('div');
    menuField.id = 'menu';
    contentDiv.appendChild(menuField);

    // get currentButton
    const currButton = document.querySelector('.current-button');
    if (currButton){
        currButton.classList.remove('current-button');
    }
    const menuButton = document.getElementById("menu-button");
    menuButton.classList.add('current-button');
}
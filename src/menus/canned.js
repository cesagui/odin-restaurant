export default function loadMenu(){
    const menuDiv = document.getElementById("menu");
    menuDiv.innerHTML = '';

    let beers = [];
    beers.push(["Campione","Barebottle", "Italian Pilsner", "SF, CA", "5.1%"]);
    beers.push(["Califormulation","Barebottle", "WC Pilsner", "SF, CA", "5.7%"]);
    beers.push(["Midnight Silk","Cellarmaker", "Dark Lager", "Oakland, CA", "5%"]);
    beers.push(["Dun' Workin'","Jackrabbit", "Pilsner", "West Sac, CA", "4.7%"]);

    for (let i = 0; i < beers.length; i++){
        console.log('beer ' + i);
        const newBeer = document.createElement('div');
        newBeer.classList.add('entry');
            for (let j = 0; j < beers[i].length; j++){
                const entry = document.createElement('div');
                entry.textContent = beers[i][j];
                newBeer.appendChild(entry);
            }
        menu.appendChild(newBeer);
    }
    const drinkNav = document.getElementById('drink-nav');
    const currButton = drinkNav.querySelector('.current-button');
    if (currButton){
        currButton.classList.remove('current-button');
    }
    const cannedButton = document.getElementById('canned-button');
    cannedButton.classList.add('current-button');
}
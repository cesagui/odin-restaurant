export default function loadMenu(){
    const menuDiv = document.getElementById("menu");
    menuDiv.innerHTML = '';

    let wines = [];
    wines.push(["Chardonnay","Ellsworth", "Chardonnay", "Sierra Foothills, CA"]);
    wines.push(["Ultraviolet","Ultraviolet", "Sparkling Rose"]);
    wines.push(["Soundtrack 2023","A Gardener's Path", "Cabernet Sauvignon", "Napa Valley ", "5%"]);

    for (let i = 0; i < wines.length; i++){
        console.log('wine ' + i);
        const newBeer = document.createElement('div');
        newBeer.classList.add('entry');
            for (let j = 0; j < wines[i].length; j++){
                const entry = document.createElement('div');
                entry.textContent = wines[i][j];
                newBeer.appendChild(entry);
            }
        menu.appendChild(newBeer);
    }


    const drinkNav = document.getElementById('drink-nav');
    const currButton = drinkNav.querySelector('.current-button');
    if (currButton){
        currButton.classList.remove('current-button');
    }
    const wineButton = document.getElementById('wine-button');
    wineButton.classList.add('current-button');
}
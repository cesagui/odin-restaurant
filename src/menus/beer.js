export default function loadMenu(){
    let beers = [];
    beers.push(["Ballesta No.21","Alaro", "Hazy IPA", "Sacramento, CA", "7%"]);
    beers.push(["La Fuerza","Berryessa", "Lager", "Winters, CA", "5%"]);
    beers.push(["Crossroads","Alaro", "King Cong x OPB", "Sacramento, CA", "6.8%"]);
    beers.push(["1887","LogOff", "Cold IPA", "Sacramento, CA", "6.5%"]);

    const menuDiv = document.getElementById("menu");
    menuDiv.innerHTML = '';
    console.log(beers);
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
    const beerButton = document.getElementById('beer-button');
    beerButton.classList.add('current-button');
}
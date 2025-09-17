export default function loadPageContent(){
    const contentDiv = document.getElementById('content');
    contentDiv.innerHTML = '';
    const beerLabel = document.createElement('h3');
    beerLabel.textContent = 'Beer';
    const beerList = document.createElement('ul');
    
    let beerEntry = document.createElement('li');
    beerEntry.textContent = 'something';
    beerList.appendChild(beerEntry);
    contentDiv.appendChild(beerLabel);
    contentDiv.appendChild(beerList);
    contentDiv.appendChild(beerList);

    // get currentButton
    const currButton = document.querySelector('.current-button');
    if (currButton){
        currButton.classList.remove('current-button');
    }
    const menuButton = document.getElementById("menu-button");
    menuButton.classList.add('current-button');
}
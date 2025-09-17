export default function loadPageContent(){
    const contentDiv = document.getElementById('content');
    contentDiv.innerHTML = "";
    const p = document.createElement('p');
    p.textContent = 'This is the about page.';
    contentDiv.appendChild(p);

    // get currentButton
    const currButton = document.querySelector('.current-button');
    if (currButton){
        currButton.classList.remove('current-button');
    }
    const aboutButton = document.getElementById("about-button");
    aboutButton.classList.add('current-button');
}
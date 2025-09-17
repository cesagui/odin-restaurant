export default function loadPageContent(){
    const contentDiv = document.getElementById('content');
    contentDiv.innerHTML = "";
    const p = document.createElement('p');
    p.textContent = 'This is the about page.';
    contentDiv.appendChild(p);
}
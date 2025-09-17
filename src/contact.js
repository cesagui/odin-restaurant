export default function loadPageContent(){
    const contentDiv = document.getElementById('content');
    contentDiv.innerHTML = "";
    const p = document.createElement('p');
    p.textContent = 'This is the contact page.';
    contentDiv.appendChild(p);
}
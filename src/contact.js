export default function loadPageContent(){
    const contentDiv = document.getElementById('content');
    contentDiv.innerHTML = "";
    const title = document.createElement('h3');
    title.textContent = 'Sound Off - Say Hello!';
    contentDiv.appendChild(title);

    const desc = document.createElement('div');
    desc.id = "form-text";
    desc.textContent = 'Thank you for reaching out to Legend Has It. Please take a minute and fill out the form below to give us a better understanding of how we can help.';
    contentDiv.appendChild(desc);

    const form = document.createElement('form');
    const nameInput = document.createElement('input');
    nameInput.setAttribute("placeholder", 'Name');
    const emailInput = document.createElement('input');
    emailInput.setAttribute("placeholder", 'E-mail');
    const phoneInput = document.createElement('input');
    phoneInput.setAttribute("placeholder", 'Phone Number');
    const messageInput = document.createElement('textarea');
    messageInput.setAttribute("placeholder", 'Message');
    messageInput.setAttribute("rows", '16');
    form.appendChild(nameInput);
    form.appendChild(emailInput);
    form.appendChild(phoneInput);
    form.appendChild(messageInput);

    contentDiv.appendChild(form);

    // get currentButton
    const currButton = document.querySelector('.current-button');
    if (currButton){
        currButton.classList.remove('current-button');
    }
    const contactButton = document.getElementById("contact-button");
    contactButton.classList.add('current-button');
}
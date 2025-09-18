export default function loadPageContent(){
    const contentDiv = document.getElementById('content');
    contentDiv.innerHTML = "";

    const mtRow = document.createElement('div');
    mtRow.classList.add('flex-row');
    const mt = document.createElement('div');
    mt.textContent = 'Monday - Tuesday:';
    const mtHours = document.createElement('div');
    mtHours.textContent = 'Closed';
    mtRow.appendChild(mt);
    mtRow.appendChild(mtHours);
    contentDiv.appendChild(mtRow);

    const wtRow = document.createElement('div');
    wtRow.classList.add('flex-row');
    const wt = document.createElement('div');
    wt.textContent = 'Wednesday - Thursday:';
    const wtHours = document.createElement('div');
    wtHours.textContent = '3pm - 11pm';
    wtRow.appendChild(wt);
    wtRow.appendChild(wtHours);
    contentDiv.appendChild(wtRow);

    const fsRow = document.createElement('div');
    fsRow.classList.add('flex-row');
    const fs = document.createElement('div');
    fs.textContent = 'Friday - Saturday:';
    const fsHours = document.createElement('div');
    fsHours.textContent = '3pm - 12am';
    fsRow.appendChild(fs);
    fsRow.appendChild(fsHours);
    contentDiv.appendChild(fsRow);

    const sRow = document.createElement('div');
    sRow.classList.add('flex-row');
    const s = document.createElement('div');
    s.textContent = 'Sunday:';
    const sHours = document.createElement('div');
    sHours.textContent = '3pm - 8pm';
    sRow.appendChild(s);
    sRow.appendChild(sHours);
    contentDiv.appendChild(sRow);

    // get currentButton
    const currButton = document.querySelector('.current-button');
    if (currButton){
        currButton.classList.remove('current-button');
    }
    const aboutButton = document.getElementById("about-button");
    aboutButton.classList.add('current-button');
}
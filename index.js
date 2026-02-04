const cardList = document.querySelector('.cardList');
const [inputName, inputLastName, inputPhone, inputEmail] = ['inputName', 'inputLastName', 'inputPhone', 'inputEmail'].map(x => document.querySelector('.' + x));
const saveButton = document.querySelector('.save');

let maxId = localStorage.getItem("maxId");

if (maxId === null) {
    localStorage.setItem("maxId", "0");
    maxId = localStorage.getItem("maxId");
}

let cardEdit = localStorage.getItem("cardEdit");

if (cardEdit === null) {
    localStorage.setItem("cardEdit", "false");
    cardEdit = localStorage.getItem("cardEdit");
}

maxId = Number(maxId);
cardEdit = (cardEdit === "false") ? false : true;

const cardTemp = (currentId, name, lastName, phoneNumber, email) => {
    return `
    <li data-id="${currentId}" class="card">
        <h3 class="name">Full name: ${name} ${lastName}</h3>
        <p class="text">Phone number: ${phoneNumber}</p>
        <p class="text">Email: ${email}</p>
        <button onclick="editCard(${currentId})" type="button" class="buttonEdit">Edit</button>
        <button onclick="removeCard(${currentId})" type="button" class="buttonClose">✕</button>
    </li>
    `;
}

const renderCard = (id) => {
    cardList.innerHTML += cardTemp(...localStorage.getItem(id).split('|'))
}

if (maxId !== 0) {
    for (let i = 0; i < maxId; i++) {
        if (localStorage.getItem(i) === null) {
            continue;
        }
        renderCard(i);
    }
}

const findCard = (id) => {
    for (let idx = 0; idx < cardList.children.length; idx++) {
        let child = cardList.children.item(idx);
        if (Number(child.dataset.id) === id) {
            return child;
        }
    }
}

const removeCard = (id) => {
    let card = findCard(id);
    card.remove();
    localStorage.removeItem(id);
}

const addCard = () => {
    if (cardEdit) {
        let id = Number(localStorage.getItem("cardEdit").split('|')[1]);
        let card = findCard(id);
        localStorage.setItem("cardEdit", "false");
        cardEdit = false;
        card.remove();
        localStorage.setItem(id, `${id}|${inputName.value}|${inputLastName.value}|${inputPhone.value}|${inputEmail.value}`);
        renderCard(id);
        return;
    }
    localStorage.setItem(maxId, `${maxId}|${inputName.value}|${inputLastName.value}|${inputPhone.value}|${inputEmail.value}`);
    renderCard(maxId);
    maxId++;
    localStorage.setItem("maxId", maxId);
    return;
}

const editCard = (id) => {
    let card = findCard(id);
    card.style.backgroundColor = 'rgb(107, 107, 11)';
    localStorage.setItem("cardEdit", "true|" + id);
    cardEdit = true;
    [_, inputName.value, inputLastName.value, inputPhone.value, inputEmail.value] = localStorage.getItem(id).split('|');
}

if (cardEdit) {
    let id = Number(localStorage.getItem("cardEdit").split('|')[1]);
    let card = findCard(id);
    card.style.backgroundColor = 'rgb(107, 107, 11)';
}
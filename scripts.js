const itemList = document.querySelector(".list");
const newItemInput = document.getElementById("newItem");

/* Adiciona um novo item à lista */
document.querySelector("form").addEventListener("submit", function (e) {
    e.preventDefault();

    const newItemText = newItemInput.value.trim();
    if (newItemText) {
        addItem(newItemText);
        newItemInput.value = "";
    }
});

/* Função para adicionar um item à lista */
function addItem(text) {
    const listItem = document.createElement("li");
    listItem.classList.add("listItem");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.id = `item-${Date.now()}`;
    listItem.appendChild(checkbox);

    const label = document.createElement("label");
    label.htmlFor = checkbox.id;
    label.classList.add("itemName");
    label.textContent = text;
    listItem.appendChild(label);

    const removeButton = document.createElement("img");
    removeButton.src = "img/lixeira.svg";
    removeButton.alt = "Remover item";
    removeButton.classList.add("removeItem");
    listItem.appendChild(removeButton);
    removeButton.addEventListener("click", function () {
        itemList.removeChild(listItem);
        showAlert();
    });
    listItem.appendChild(removeButton);

    itemList.appendChild(listItem);
}

/* Remover item da lista */
document.querySelectorAll('.removeItem').forEach(function(button) {
    button.addEventListener('click', function() {
        const listItem = button.closest('.listItem');
        if (listItem) {
            itemList.removeChild(listItem);
            showAlert();
        }
    });
});

/* Mostrar alerta de remoção */
function showAlert() {
    const alert = document.querySelector(".alertWarning");
    alert.style.display = "flex";
    setTimeout(() => {
        alert.style.display = "none";
    }, 5000);
}

/* Fechar mensagem de alerta */
document.querySelectorAll(`.closeAlert`).forEach(function(button) {
    button.addEventListener('click', function() {
        const alert = document.querySelector(".alertWarning");
        alert.style.display = "none";
    });
});
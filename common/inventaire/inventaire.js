document.addEventListener('DOMContentLoaded', () => {
    // Créer le bouton pour afficher la barre d'inventaire
    const showButton = document.createElement('button');
    showButton.textContent = 'Afficher la barre d\'inventaire';
    showButton.classList.add('inventory-toggle');
    showButton.classList.add('showbuttoninventaire');
    document.body.appendChild(showButton);

    // Créer la barre d'inventaire
    const inventoryBar = document.createElement('div');
    inventoryBar.classList.add('inventory-bar');

    // Créer le bouton pour masquer la barre d'inventaire
    const hideButton = document.createElement('button');
    hideButton.textContent = 'Masquer';
    hideButton.classList.add('inventory-toggle');
    inventoryBar.appendChild(hideButton);

    // Créer les 10 cases de l'inventaire
    for (let i = 0; i < 10; i++) {
        const inventoryItem = document.createElement('div');
        inventoryItem.classList.add('inventory-item', 'empty');
        inventoryBar.appendChild(inventoryItem);
    }

    // Ajouter la barre d'inventaire au corps du document
    document.body.appendChild(inventoryBar);

    // Fonction pour afficher la barre d'inventaire
    function showInventoryBar() {
        inventoryBar.style.top = '0';
    }

    // Fonction pour masquer la barre d'inventaire
    function hideInventoryBar() {
        inventoryBar.style.top = '-70px';
    }

    // Événements des boutons
    showButton.addEventListener('click', showInventoryBar);
    hideButton.addEventListener('click', hideInventoryBar);

    // Charger les images depuis le fichier JSON
    async function loadInventory() {
        try {
            const response = await fetch('inventaire.json');
            const items = await response.json();
            populateInventory(items);
        } catch (error) {
            console.error('Erreur lors du chargement de l\'inventaire :', error);
        }
    }


    function populateInventory(items) {
        const inventorySlots = document.querySelectorAll('.inventory-item');
        items.slice(0, 10).forEach((item, index) => {
            const slot = inventorySlots[index];
            slot.classList.remove('empty');
            const img = document.createElement('img');
            img.src = item.image_url;
            img.alt = item.name;
            img.draggable = true;
            img.id = `inventory-item-${item.id}`;
            img.addEventListener('dragstart', handleDragStart);
            img.addEventListener('dragend', handleDragEnd);
            slot.appendChild(img);
        });
    }




function populateInventory(items) {
    const inventorySlots = document.querySelectorAll('.inventory-item');
    items.slice(0, 10).forEach((item, index) => {
        const slot = inventorySlots[index];
        slot.classList.remove('empty');
        const img = document.createElement('img');
        img.src = item.image_url;
        img.alt = item.name;
        img.id = `inventory-item-${item.id}`;
        img.draggable = true;
        img.addEventListener('dragstart', (event) => {
            event.dataTransfer.setData('text/plain', img.id);
        });
        slot.appendChild(img);
    });
}

// ... (autres parties du code)



    function handleDragStart(event) {
        event.dataTransfer.setData('text/plain', event.target.id);
    }

    function handleDragEnd(event) {

    }


    loadInventory();
});

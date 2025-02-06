document.querySelectorAll('.tag').forEach(tag => {
    tag.addEventListener('dragstart', function (event) {
        event.dataTransfer.setData('text/plain', this.textContent);
        this.style.opacity = '0.5'; // Diminue l'opacité pour indiquer que l'élément est en cours de déplacement
    });

    tag.addEventListener('dragend', function () {
        this.style.opacity = '1'; // Restaure l'opacité
    });
});

document.querySelectorAll('.placeholder').forEach(placeholder => {
    placeholder.addEventListener('dragover', function (event) {
        event.preventDefault(); // Nécessaire pour permettre le drop
        this.style.borderColor = '#ffffff'; // Change la bordure en survol
    });

    placeholder.addEventListener('dragleave', function () {
        this.style.borderColor = '#6cb0e4'; // Restaure la bordure
    });

    placeholder.addEventListener('drop', function (event) {
        event.preventDefault();
        const data = event.dataTransfer.getData('text/plain');
        if (!this.textContent) { // Vérifie si le placeholder est vide
            this.textContent = data;
            this.setAttribute('data-answer', data);
            placeholder.classList.add('filled'); // Retire les underscores

            // Supprime le tag glissé
            const draggedTag = Array.from(document.querySelectorAll('.tag')).find(tag => tag.textContent === data);
            if (draggedTag) {
                draggedTag.remove();
            }
        }
    });
});

// Validation de la réponse
document.getElementById('validate').addEventListener('click', function () {
    let correct = true;
    document.querySelectorAll('.placeholder').forEach(placeholder => {
        if (placeholder.dataset.correct !== placeholder.dataset.answer) {
            correct = false;
        }
    });
    const result = document.getElementById('result');
    if (correct) {
        window.location.href = '../../door/end_screen/sucess.html'; 
    } else {
        window.location.href = '../../door/end_screen/failure.html'; 
    }
});

function resetGame() {
    const tagContainer = document.querySelector('.tags');

    //restore tags
    const originalTags = ["Brother", "Beloved", "Disease", "Pain", "Died", "Wedding", "Birthday", "Mistake", "Parents"];

    //empty existing tags
    tagContainer.innerHTML = '';

    //rebuild tag list
    originalTags.forEach(tagText => {
        const tag = document.createElement('div');
        tag.classList.add('tag');
        tag.textContent = tagText;
        tag.setAttribute('draggable', 'true');
        tagContainer.appendChild(tag);
    });
    //clear placeholders
    document.querySelectorAll('.placeholder').forEach(placeholder => {
        placeholder.textContent = ''; 
        placeholder.removeAttribute('data-answer');
        placeholder.classList.remove('filled');
        placeholder.style.borderColor = '#6cb0e4'; 
    });
    //reset drag drop
    document.querySelectorAll('.tag').forEach(tag => {
        tag.addEventListener('dragstart', function (event) {
            event.dataTransfer.setData('text/plain', this.textContent);
            this.style.opacity = '0.5';
        });

        tag.addEventListener('dragend', function () {
            this.style.opacity = '1';
        });
    });

}

//attach resetGame to button reset
document.getElementById('reset').addEventListener('click', resetGame);



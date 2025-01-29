document.addEventListener('DOMContentLoaded', () => {
    const dropZone = document.getElementById('dropZone');

    // Empêcher le comportement par défaut lors du survol de la zone de dépôt
    dropZone.addEventListener('dragover', (event) => {
        event.preventDefault();
    });

    dropZone.addEventListener('drop', (event) => {
        event.preventDefault();
        const imageId = event.dataTransfer.getData('text/plain');
        const image = document.getElementById(imageId);
        if (image) {
            const clonedImage = image.cloneNode(true);
            clonedImage.classList.add('dropped-piece');

            // Position prédéfinie pour la pièce déposée
            const predefinedPositions = [
                { left: '50px', top: '50px' },
                { left: '150px', top: '50px' },
                { left: '250px', top: '50px' },
                // Ajoutez d'autres positions si nécessaire
            ];

            // Assigner une position fixe basée sur l'ID de l'image
            const positionIndex = parseInt(imageId) - 1;
            if (predefinedPositions[positionIndex]) {
                clonedImage.style.left = predefinedPositions[positionIndex].left;
                clonedImage.style.top = predefinedPositions[positionIndex].top;
            } else {
                // Si aucune position prédéfinie n'est disponible, placer au centre
                clonedImage.style.left = '51%';
                clonedImage.style.top = '56%';
                clonedImage.style.transform = 'translate(-50%, -50%)';
            }

            dropZone.appendChild(clonedImage);
        }
    });
});
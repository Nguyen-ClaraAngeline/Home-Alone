let endButton = document.getElementById('end-button');

document.addEventListener('DOMContentLoaded', function () {
  setTimeout(function () {
    endButton.style.display = 'block';
  }, 30000); // Affiche le bouton après 30 secondes
});

if (endButton) {
  endButton.addEventListener('click', function (event) {
    event.preventDefault();
    resetInventory();
  });
}

function resetInventory() {
  const url = `/resetInventory.js`;
  console.log('reset fetch');

  // Use fetch to call the backend
  fetch(url)
    .then((response) => {
      if (!response.ok) {
        throw new Error('Error in reset inventory.');
      }
      return response.text();
    })
    .then((data) => {
      console.log('Inventory reset!');
      window.location.href = '../../home/home.html';
    })
    .catch((error) => {
      console.error('Error:', error);
    });
}

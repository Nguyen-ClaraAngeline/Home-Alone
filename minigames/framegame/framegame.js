const pieceOrder = [
  "0_key.png",
  "1_text.png",
  "2_shadow.png",
  "3_teddybear.png",
  "4_knife.png",
  "5_clock.png",
  "6_rose.png"
];
const placedPieces = [];

// Initialize the blank board
window.onload = function() {
  for (let i = 0; i < pieceOrder.length; i++) {
      const tile = document.createElement("img");
      tile.src = "./assets/blank.png";
      tile.classList.add("piece-container");
      tile.style.zIndex = i;
      document.getElementById("board").append(tile);
  }

  // Make inventory images draggable
  const inventoryItems = document.querySelectorAll(".inventory-item img");
  inventoryItems.forEach(img => {
      img.addEventListener("dragstart", dragStart);
  });
};

// Dragging logic
function dragStart(event) {
  event.dataTransfer.setData("text", event.target.getAttribute("data-piece"));
}

// Allow dropping onto the board
const board = document.getElementById("board");
board.addEventListener("dragover", function(event) {
  event.preventDefault();
});

// Handle dropping onto the board
board.addEventListener("drop", function(event) {
  event.preventDefault();
  const pieceName = event.dataTransfer.getData("text");
  if (placedPieces.includes(pieceName)) return;

  const tile = document.createElement("img");
  tile.src = `./assets/${pieceName}`;
  tile.classList.add("piece-container");
  tile.style.zIndex = pieceOrder.indexOf(pieceName);
  board.append(tile);
  placedPieces.push(pieceName);

  // Remove piece from inventory bar
  const inventoryImages = document.querySelectorAll(".inventory-item img");
  inventoryImages.forEach(img => {
      if (img.getAttribute("data-piece") === pieceName) {
          img.parentElement.classList.add("empty");
          img.remove();
      }
  });

  checkWin();
});

// Check win condition
function checkWin() {
  if (JSON.stringify(placedPieces) === JSON.stringify(pieceOrder)) {
      alert("Congratulations! You've completed the puzzle!");
  }
}

// Show/hide inventory bar
const inventoryBar = document.getElementById("inventoryBar");
function showInventoryBar() {
  inventoryBar.style.display = "flex";
}

function hideInventoryBar() {
  inventoryBar.style.display = "none";
}
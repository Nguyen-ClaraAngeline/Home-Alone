const cards = document.getElementsByClassName("memory-card");
var message = document.getElementById("showMessage");

console.log(message);

message.style.display="none";

let flipped = false;
let firstCard;
let secondCard;
let lock = false;
let count =0;

var flipCard = function () {
  if (lock === false) {
    if (this === firstCard) return;
    console.log("clicked");
    this.classList.toggle("flip");

    if (flipped == false) {
      //click 1
      flipped = true;
      firstCard = this;
    } else {
      //click 2
      flipped = false;
      secondCard = this;

      console.log(firstCard, secondCard);
      console.log(firstCard.dataset.framework);
      console.log(secondCard.dataset.framework);

      matchCheck();
    }
  }
};

const testDivs = Array.prototype.filter.call(cards, (card, i) => {
  card.addEventListener("click", flipCard, false);
});

function matchCheck() {
  if (firstCard.dataset.framework === secondCard.dataset.framework) {
    cardMatched();
    console.log("Event executed");
    winGame(message);
  } else {
    unflipCard();
  }
}

function cardMatched() {
  firstCard.removeEventListener("click", flipCard);
  secondCard.removeEventListener("click", flipCard);

  reset();
}

function unflipCard() {
  lock = true;

  setTimeout(() => {
    firstCard.classList.remove("flip");
    secondCard.classList.remove("flip");
    reset();
  }, 300);
}

function reset() {
  flipped = false;
  lock = false;
  firstCard = null;
  secondCard = null;
}

//to fix
(function shuffle() {
  Array.from(testDivs).forEach((card) => {
    let position = Math.floor(Math.random() * 9);
    card.style.order = position;
  });
})();


function winGame(message) {
    count++;
    console.log(count);
    if(count == 4){
        console.log("you win");
        console.log(message);
        message.style.display="show";
        
    }
   return count; 
}



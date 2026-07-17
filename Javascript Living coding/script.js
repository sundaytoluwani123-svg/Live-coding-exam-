let askingPrice = 5000;
    let minPrice = 3500;


    function checkOffer() {
      let offer = document.getElementById("offerBox").value;
      offer = Number(offer);

      let message = "";
      let colorClass = "";

      if (offer >= askingPrice) {
        message = "Deal! You go carry am go.";
        colorClass = "deal";
      } else if (offer >= minPrice) {
        message = "Abeg add small money.";
        colorClass = "middle";
      } else {
        message = "Ah ah, that price too low o!";
        colorClass = "low";
      }

      let resultBox = document.getElementById("resultBox");
      resultBox.innerHTML = "Your offer: ₦" + offer + " -> " + message;
      resultBox.className = colorClass;
    }

  
    function simulateRounds() {
      let roundsList = document.getElementById("roundsList");
      roundsList.innerHTML = ""; 

      let offer = 2000;

      for (let round = 1; round <= 5; round++) {
        let message = "";
        let colorClass = "";

        if (offer >= askingPrice) {
          message = "Deal! You go carry am go.";
          colorClass = "round-deal";
        } else if (offer >= minPrice) {
          message = "Abeg add small money.";
          colorClass = "round-middle";
        } else {
          message = "Ah ah, that price too low o!";
          colorClass = "round-low";
        }

        let listItem = document.createElement("li");
        listItem.innerHTML = "Round " + round + ": Offer ₦" + offer + " -> " + message;
        listItem.className = colorClass;
        roundsList.appendChild(listItem);

        offer = offer + 500; 
      }
    }
  
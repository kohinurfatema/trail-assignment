//heart icon increasing//
const heartCount = document.getElementById("heart-count");

const heartBtns = document.querySelectorAll(".heart-btn");

let count = 0;

for(const btn of heartBtns){
    btn.addEventListener("click",function(e){
        count++;
        heartCount.textContent = count;
        console.log(count);
    })
}



let coins = 100;
    const coinCount = document.getElementById("coin-count");
    console.log(coinCount);
    const callHistory = document.getElementById("call-history");
    console.log(callHistory);
    const callButtons = document.querySelectorAll(".call-btn");
    console.log(callButtons);

    for (const btn of callButtons) {
      btn.addEventListener("click", function () {
        const card = btn.closest(".card");
        console.log(card);
        const serviceName = card.querySelector(".service-name").textContent;
        console.log(serviceName);
        const serviceNumber = card.querySelector(".service-number").textContent;
        console.log(serviceNumber);

        if (coins < 20) {
          alert("Not enough coins! You need at least 20 coins.");
          return;
        }

        coins -= 20;
        coinCount.textContent = coins;

        alert("Calling " + serviceName + " at " + serviceNumber);


        const li = document.createElement("li");
        li.className = "p-2 border-b";

        const nameEl = document.createElement("p");
        nameEl.textContent = serviceName;
        nameEl.className = "font-bold";

        const numberEl = document.createElement("p");
        numberEl.textContent = serviceNumber;
        numberEl.className = "text-gray-600 text-sm";

        li.appendChild(nameEl);
        li.appendChild(numberEl);
        callHistory.appendChild(li);
      });
    }


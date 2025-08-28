// -------------------------
// HEART BUTTONS (favorites)
// -------------------------
const heartCount = document.getElementById("heart-count");
const heartBtns = document.querySelectorAll(".heart-btn");

let heartTotal = 0;

for (const btn of heartBtns) {
  btn.addEventListener("click", function () {
    heartTotal++;
    heartCount.textContent = heartTotal;
  });
}

// -------------------------
// COINS + CALL BUTTONS
// -------------------------
let coins = 100;
const coinCount = document.getElementById("coin-count");
const callHistory = document.getElementById("call-history");
const callButtons = document.querySelectorAll(".call-btn");

coinCount.textContent = coins;

// Start with an empty call history
callHistory.innerHTML = "";

for (const btn of callButtons) {
  btn.addEventListener("click", function () {
    const card = btn.closest(".card");
    const serviceName = card.querySelector(".service-name").textContent;
    const serviceNumber = card.querySelector(".service-number").textContent;

    // Not enough coins
    if (coins < 20) {
      alert("Not enough coins! You need at least 20 coins.");
      return;
    }

    // Deduct coins
    coins -= 20;
    coinCount.textContent = coins;

    // Alert
    alert("Calling " + serviceName + " at " + serviceNumber);

    // Current local time
    const timeString = new Date().toLocaleString();

    // Add to call history
    const li = document.createElement("li");
    li.className = "p-2 border-b";

    const nameEl = document.createElement("p");
    nameEl.textContent = serviceName;
    nameEl.className = "font-bold";

    const numberEl = document.createElement("p");
    numberEl.textContent = serviceNumber;
    numberEl.className = "text-gray-600 text-sm";

    const timeEl = document.createElement("p");
    timeEl.textContent = "Called at: " + timeString;
    timeEl.className = "text-gray-400 text-xs";

    li.appendChild(nameEl);
    li.appendChild(numberEl);
    li.appendChild(timeEl);
    callHistory.appendChild(li);
  });
}

// -------------------------
// COPY BUTTONS (count + copy)
// -------------------------
let copyCount = 0;
const copyCountEl = document.getElementById("copy-count");
const copyButtons = document.querySelectorAll(".btn-outline");

for (const btn of copyButtons) {
  btn.addEventListener("click", function () {
    const card = btn.closest(".card");
    const serviceNumber = card.querySelector(".service-number").textContent;

    navigator.clipboard.writeText(serviceNumber).then(() => {
      copyCount++;
      if (copyCountEl) copyCountEl.textContent = String(copyCount);
      alert("Copied: " + serviceNumber);
    }).catch(() => {
      alert("Copy failed.");
    });
  });
}

// -------------------------
// CLEAR HISTORY BUTTON
// -------------------------
const clearHistoryBtn = document.getElementById("clear-history");

if (clearHistoryBtn) {
  clearHistoryBtn.addEventListener("click", function () {
    callHistory.innerHTML = "";
  });
}


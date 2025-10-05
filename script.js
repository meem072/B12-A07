// Select elements
const callButtons = document.querySelectorAll(".call");
const copyButtons = document.querySelectorAll(".copy");
const historyList = document.getElementById("historyList");
const clearHistory = document.getElementById("clearHistory");

// Handle Call
callButtons.forEach((btn, index) => {
  btn.addEventListener("click", () => {
    const number = btn.parentElement.querySelector("p").innerText;
    const name = btn.parentElement.querySelector("h3").innerText;
    const time = new Date().toLocaleTimeString();

    // Add to call history
    const li = document.createElement("li");
    li.textContent = `${name} (${number}) - ${time}`;
    historyList.prepend(li);
  });
});

// Handle Copy
copyButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const number = btn.parentElement.querySelector("p").innerText;
    navigator.clipboard.writeText(number);
    alert(`Copied: ${number}`);
  });
});

// Clear History
clearHistory.addEventListener("click", () => {
  historyList.innerHTML = "";
});


const goal = 25;
let entries = [];
const entriesWrapper = document.querySelector("#entries");
document.getElementById("target").innerHTML = goal;

function addNewEntry(newEntry) {
  entriesWrapper.removeChild(entriesWrapper.firstElementChild);
  const listItem = document.createElement("li");
  const listValue = document.createTextNode(newEntry);
  listItem.appendChild(listValue);

  entriesWrapper.appendChild(listItem);
}

function reducer(total, currentValue) {
  return total + currentValue;
}

function calcTotal() {
  const totalValue = entries.reduce(reducer);
  document.getElementById("total").innerHTML = totalValue.toFixed(1) + " miles";
  document.getElementById("avgDistance").innerText =
    (totalValue / entries.length).toFixed(1) + " miles";
  document.getElementById("weekHigh").innerText =
    Math.max(...entries).toFixed(1) + " miles";
  document.getElementById("progressTotal").innerText = totalValue.toFixed(1);
}
function calcGoal() {
  const totalWeekValue = entries.reduce(reducer);
  const completedPercent = (totalWeekValue / goal) * 100; // Actual value
  const circlePercent = Math.min(completedPercent, 100); // Restricted to 100 for pie chart plotting
  const progressCircle = document.querySelector("#progressCircle");
  const progressText = document.querySelector("#progressText");

  progressCircle.style.background = `conic-gradient(#70db70 ${circlePercent}%, #2d3740 ${circlePercent}% 100%)`;
  progressText.textContent = completedPercent.toFixed(1) + "%";
}
function handleSubmit(event) {
  event.preventDefault();
  const entry = Number(document.querySelector("#entry").value);
  if (!entry) return;
  document.querySelector("form").reset();
  entries.push(entry);
  addNewEntry(entry);
  calcTotal();
  calcGoal();
}

const form = document
  .querySelector("form")
  .addEventListener("submit", handleSubmit);

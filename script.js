const getSumBtn = document.createElement("button");
getSumBtn.append("Get Total Price");
document.body.appendChild(getSumBtn);

const getSum = () => {
  const priceElements = document.querySelectorAll(".price");

  let total = 0;
  priceElements.forEach((el) => {
    total += Number(el.textContent.trim()) || 0;
  });

  const existingTotal = document.getElementById("ans");
  if (existingTotal) {
    existingTotal.parentElement.remove();
  }

  const table = document.querySelector("table");
  const newRow = document.createElement("tr");
  const totalCell = document.createElement("td");

  totalCell.id = "ans";
  totalCell.textContent = total;

  newRow.appendChild(totalCell);
  table.appendChild(newRow);
};

getSumBtn.addEventListener("click", getSum);
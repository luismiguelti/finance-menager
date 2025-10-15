const form = document.getElementById("transaction-form");
const list = document.getElementById("transaction-list");

async function loadTransactions() {
  const res = await fetch("/transactions");
  const data = await res.json();
  renderTransactions(data);
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const description = document.getElementById("description").value;
  const amount = parseFloat(document.getElementById("amount").value);
  const type = document.getElementById("type").value;

  await fetch("/transactions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ description, amount, type }),
  });

  form.reset();
  loadTransactions();
});

async function deleteTransaction(id) {
  await fetch(`/transactions/${id}`, { method: "DELETE" });
  loadTransactions();
}

function renderTransactions(transactions) {
  list.innerHTML = "";
  let income = 0,
    expense = 0;

  transactions.forEach((t) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${t.description}</td>
      <td>R$ ${t.amount.toFixed(2)}</td>
      <td>${t.type}</td>
      <td><button onclick="deleteTransaction(${t.id})">Excluir</button></td>
    `;
    list.appendChild(row);

    if (t.type === "entrada") income += t.amount;
    else expense += t.amount;
  });

  document.getElementById("income").textContent = income.toFixed(2);
  document.getElementById("expense").textContent = expense.toFixed(2);
  document.getElementById("balance").textContent = (income - expense).toFixed(2);
}

loadTransactions();

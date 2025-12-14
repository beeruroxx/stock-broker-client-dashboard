const socket = io("http://localhost:3000");

const email = localStorage.getItem("email");
if (!email) {
  window.location.href = "index.html";
}

socket.emit("login", email);

function subscribe() {
  const stock = document.getElementById("stockSelect").value;
  socket.emit("subscribe", stock);
}

socket.on("priceUpdate", (prices) => {
  const stocksDiv = document.getElementById("stocks");
  stocksDiv.innerHTML = "";

  for (const stock in prices) {
    const div = document.createElement("div");
    div.className = "stock";
    div.innerText = `${stock} : $${prices[stock]}`;
    stocksDiv.appendChild(div);
  }
});

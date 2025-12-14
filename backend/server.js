const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
app.use(cors());

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*"
  }
});

const SUPPORTED_STOCKS = ["GOOG", "TSLA", "AMZN", "META", "NVDA"];

// store user subscriptions
const userSubscriptions = {};

// generate random price
function randomPrice() {
  return (Math.random() * 1000 + 100).toFixed(2);
}

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("login", (email) => {
    userSubscriptions[socket.id] = {
      email,
      stocks: []
    };
  });

  socket.on("subscribe", (stock) => {
    if (
      SUPPORTED_STOCKS.includes(stock) &&
      !userSubscriptions[socket.id].stocks.includes(stock)
    ) {
      userSubscriptions[socket.id].stocks.push(stock);
    }
  });

  socket.on("disconnect", () => {
    delete userSubscriptions[socket.id];
    console.log("User disconnected:", socket.id);
  });
});

// update stock prices every second
setInterval(() => {
  for (const socketId in userSubscriptions) {
    const user = userSubscriptions[socketId];
    const prices = {};

    user.stocks.forEach((stock) => {
      prices[stock] = randomPrice();
    });

    io.to(socketId).emit("priceUpdate", prices);
  }
}, 1000);

server.listen(3000, () => {
  console.log("Backend running on http://localhost:3000");
});

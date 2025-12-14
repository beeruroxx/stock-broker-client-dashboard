Stock Broker Client Web Dashboard-->

A real-time stock broker client web dashboard that allows multiple users to subscribe to stock tickers and view live price updates without refreshing the page.

This project demonstrates real-time communication, asynchronous updates, and multi-user support using WebSockets.

Features-->

- Email-based user login
- Subscribe to supported stock ticker codes
- Live stock price updates every second (no page refresh)
- Supports multiple users simultaneously with independent subscriptions
- Real-time dashboard updates using WebSockets
- Clean separation of frontend and backend

Supported Stocks-->

The dashboard currently supports the following stock tickers:

- GOOG
- TSLA
- AMZN
- META
- NVDA

Stock prices are simulated using a random number generator, as real market data is not required for this assignment.

Tech Stack-->

Frontend

- HTML
- CSS
- JavaScript
  Backend
- Node.js
- Express.js
- Socket.IO (WebSockets)

Architecture Overview

- Users log in using their email address.
- Each user can subscribe to one or more stock tickers.
- The backend maintains user subscriptions using socket connections.
- Stock prices are generated every second and pushed to users in real time.
- Each connected user receives updates only for their subscribed stocks.

Project Structure

stock-broker-dashboard/
│
├── backend/
│ ├── package.json
│ └── server.js
│
├── frontend/
│ ├── index.html
│ ├── dashboard.html
│ ├── style.css
│ └── script.js
│
├── README.md

http://localhost:3000

Real-Time Update Mechanism-->

The backend generates random stock prices every second.

Updates are sent using Socket.IO without refreshing the page.

Each user receives updates based on their own stock subscriptions.

Testing Multi-User Behavior-->

Open index.html in two different browsers (or incognito mode).

Log in using different email addresses.

Subscribe to different stocks in each session.

Observe independent, real-time updates on both dashboards.

This project satisfies all requirements specified in the assignment:

✔ Email-based login
✔ Stock subscription via ticker code
✔ Live updates without page refresh
✔ Support for multiple users
✔ Asynchronous real-time updates
✔ Simulated stock prices


require("dotenv").config();
const http = require("http");
const app = require("./src/app");
const connectDB = require("./src/config/db");
const initSocket = require("./src/socket/socket");

connectDB();
const server = http.createServer(app);
const io = initSocket(server);
app.set("io", io);

server.listen(process.env.PORT || 5000, () => {
  console.log("Server running");
});

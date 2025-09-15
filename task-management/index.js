// Nhúng
const express = require("express");
const bodyParser = require("body-parser");
require("dotenv").config();
const cors = require("cors");
const cookieParser = require("cookie-parser");
const http = require("http");
const { Server } = require("socket.io");
const Chat = require("../task-management/api/models/chat.model");

//Kết nối database
const database = require("./configs/database");
database.connect();
// Khởi tạo app gọi đến express
const app = express();
// tạo cổng
const port = process.env.PORT;
//dùng cors
// app.use(cors());
app.use(cors());
//socketio
app.use(express.json());
const server = http.createServer(app);
const io = new Server(server);
io.on("connection", (socket) => {
  socket.on("CLIENT_SEND_MESSAGE", async (content) => {
    console.log(content);

    const chat = new Chat({
      user_id: content.user_id,
      content: content.content,
    });
    await chat.save();

    io.emit("SERVER_RETURN_MESSAGE", {
      user_id: content.user_id,
      infoUser: {
        _id: content.user_id,
        full_name: content.full_name,
      },
      content: content.content,
    });
  });
});

//end socketio
//dùng cookieParser
app.use(cookieParser("CUONGNUISS"));
// parse application/json
app.use(bodyParser.json());
// Nhúng routes
const route_admin = require("./api/routes/admin/base.route");
route_admin(app);
//chạy cổng
server.listen(port, "0.0.0.0", () => {
  console.log("Đã chạy vào cồng", port);
});

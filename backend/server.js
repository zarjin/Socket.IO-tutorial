import express from "express";
import http from "http";
import dotenv from "dotenv";
import cors from "cors";
import { Server } from "socket.io";

dotenv.config();
const app = express();
const server = http.createServer(app);
app.use(
  cors({
    origin: process.env.FRONTEND,
  }),
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const io = new Server(server, {
  cors: {
    origin: process.env.FRONTEND,
    methods: ["GET", "POST"],
  },
});

app.get("/", (req, res) => {
  res.send("Hello World");
});

io.on("connection", (socket) => {
  console.log("a user connected", socket.id);
  socket.on("send_message", (data) => {
    socket.emit("receive_message", data);
  });
});

const PORT = process.env.PORT;
server.listen(PORT, () => {
  console.log(`server is run ${PORT}`);
});

import { useEffect } from "react";
import io from "socket.io-client";

const socket = io.connect("http://localhost:3000");

export default function App() {
  const sendMessage = async () => {
    socket.emit("send_message", {
      senderId: "123",
      receiverId: "456",
      message: "Hello",
    });
  };

  useEffect(() => {
    socket.on("receive_message", (data) => {
      console.log(data);
    });
  }, []);

  return (
    <div>
      <button onClick={sendMessage}> Send Message </button>
    </div>
  );
}

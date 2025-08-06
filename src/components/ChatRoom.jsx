import React, { useEffect } from "react";
import { createConnection } from "../utils/chat";

const ChatRoom = () => {
  useEffect(() => {
    const connection = createConnection();
    connection.connect();

    return () => {
      connection.disconnect();
    };
  }, []);
  return <h1>Welcome to the Chat</h1>;
};

export default ChatRoom;

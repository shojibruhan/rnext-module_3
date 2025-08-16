import React, { useState } from "react";
import { useChatRoom } from "../hooks/useChatRoom";
import { showNotification } from "../utils/notification";

const ChatRoom = ({ roomId }) => {
  const [serverUrl, setServerUrl] = useState("http://localhost:1234");

  useChatRoom({
    serverUrl,
    roomId,
    onReciveMessage(msg) {
      showNotification("New Message: " + msg);
      // console.log(msg);
    },
  });

  return (
    <>
      <label>
        ServerURL:
        <input
          value={serverUrl}
          onChange={(e) => setServerUrl(e.target.value)}
        />
      </label>
      <h1>Welcome to the {roomId} room! </h1>
    </>
  );
};

export default ChatRoom;

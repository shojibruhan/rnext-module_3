import {
  useEffect,
  experimental_useEffectEvent as useEffectEvent,
} from "react";
import { createConnection } from "../utils/chat";

export function useChatRoom({ serverUrl, roomId, onReciveMessage }) {
  const onMessage = useEffectEvent(onReciveMessage);
  useEffect(() => {
    const options = {
      serverUrl,
      roomId,
    };

    const connection = createConnection(options);
    connection.on("message", onMessage);
    connection.connect();

    return () => {
      connection.disconnect();
    };
  }, [serverUrl, roomId]);
}

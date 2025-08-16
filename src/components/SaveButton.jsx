import React from "react";
import useOnlineStatus from "../hooks/useOnlineStatus";

const SaveButton = () => {
  const isOnline = useOnlineStatus();

  const handleClick = () => {
    console.log("✅ Progress Saved!");
  };

  return (
    <button disabled={!isOnline} onClick={handleClick}>
      {isOnline ? "Save progress" : "Reconnecting..."}
    </button>
  );
};

export default SaveButton;

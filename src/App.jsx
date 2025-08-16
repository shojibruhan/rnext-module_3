import React from "react";
import Form from "./components/Form";
import SaveButton from "./components/SaveButton";
import StatusBar from "./components/StatusBar";

const App = () => {
  return (
    <>
      <StatusBar />
      <SaveButton />
      <hr />
      <br />
      <Form />
    </>
  );
};

export default App;

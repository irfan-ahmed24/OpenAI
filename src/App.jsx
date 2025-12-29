import { useState } from "react";
import "./App.css";
import OpenAI from "./OpenAI";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <OpenAI />
    </>
  );
}

export default App;

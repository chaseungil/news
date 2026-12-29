import { useState } from "react";
import "./App.css";
import News from "./com/News";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <News />
    </>
  );
}

export default App;

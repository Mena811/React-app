import { useState } from "react";

function Screen({ expr, output }) {
  return (
    <div>
      <input type="text" value={expr} readOnly />
      <span>=</span>
      <input type="text" value={output} readOnly />
    </div>
  );
}


function Button({ label, handleClick }) {
  return <button onClick={() => handleClick(label)}>{label}</button>;
}


function Buttons({ handleClick }) {
  const btns = [
    "7", "8", "9", "+",
    "4", "5", "6", "-",
    "1", "2", "3", "*",
    "0", ".", "/", "=",
    "C", "⌫"
  ];

  return (
    <div>
      {btns.map((btn, i) => (
        <Button key={i} label={btn} handleClick={handleClick} />
      ))}
    </div>
  );
}

export default function App() {
  const [expr, setExpr] = useState("");
  const [output, setOutput] = useState("");

  const handleClick = (btn) => {
    if (btn === "=") {
      try {
        setOutput(eval(expr).toString());
      } catch {
        setOutput("Error");
      }
    } else if (btn === "C") {
      setExpr("");
      setOutput("");
    } else if (btn === "⌫") {
      setExpr(expr.slice(0, -1));
    } else {
      setExpr(expr + btn);
      setOutput("");
    }
  };

  return (
    <div>
      <h2>Calculator</h2>
      <Screen expr={expr} output={output} />
      <Buttons handleClick={handleClick} />
    </div>
  );
}
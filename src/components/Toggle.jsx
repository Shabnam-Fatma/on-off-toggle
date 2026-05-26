import React from "react";
import "./style.css";
import { useState } from "react";

const Toggle = () => {
  let [isOn, setIsOn] = useState(true);
  function litting() {
    setIsOn(!isOn);
  }
  return (
    <div className="main"
      style={{
        backgroundColor: isOn ? "#1f1e1e" : "#ecbae9",
      }}
    >
      <button onClick={litting} className="btn">{isOn ? "On" : "Off"}</button>
    </div>
  );
};

export default Toggle;
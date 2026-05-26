import React from "react";
import { useState } from "react";
import "./button.css"

const Button = () => {
    let [buOn, setbuOn] = useState(false);
    function show() {
        setbuOn(!buOn)
    }
  return (
    <div className="container">
      <button className="button" onClick={show}>{buOn ? "ON" : "OFF"}</button>
    </div>
  );
};

export default Button;

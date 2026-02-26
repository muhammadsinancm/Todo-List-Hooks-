// import { useLayoutEffect, useRef, useState } from "react";
import ToolTip from "./ToolTipChild";
import "./Parent.css";
import { Tool } from "./Hooks/TestHook";

function Parent() {
  const [setChange, reference, change] = Tool();
  
  function MouseEnter() {
    setChange(true);
    console.log(reference.current.calBack());
    
    console.log("mouse");
  }
  function MouseLeave() {
    setChange(false);
  }

  return (
    <div style={{ position: "relative" }}>
      <div className="div" onMouseEnter={MouseEnter} onMouseLeave={MouseLeave}>
        JS is Code Language
      </div>
      <ToolTip ref={reference} change={change} />
    </div>
  );
}

export default Parent;

import "./Parent.css";
import { Tool } from "./Hooks/TestHook";

function ParentSecond() {
  const [setChange, reference, change] = Tool();

  function MouseEnter() {
    setChange(true);
    console.log("mouse");
  }
  function MouseLeave() {
    setChange(false);
  }

  return (
    <div style={{ position: "relative" }}>
      <div className="div2" onMouseEnter={MouseEnter} onMouseLeave={MouseLeave}>
        workking?
      </div>
      <label ref={reference} className={`label2 ${change ? "open" : "close"}`}>
        Perfect{" "}
      </label>
    </div>
  );
}

export default ParentSecond;

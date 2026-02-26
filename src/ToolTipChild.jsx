import React, { useImperativeHandle } from "react";

function ToolTip(props, reference) {
  const { change } = props; 

  useImperativeHandle(reference, () => {
    return {
      calBack: () => {
        console.log("testing");
      },
    };
  });
 
  return (
    <div>
      <label ref={reference} className={`label ${change ? "open" : "close"}`}>
        ok workking{" "}
      </label>
    </div>
  );
}

export default React.forwardRef(ToolTip);

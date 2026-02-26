import { useRef, useLayoutEffect, useState, useDebugValue} from "react";

function TestHook() {
  const reference = useRef(null);
  return reference;
}

function Tool() {
  const [change, setChange] = useState(false);
  const reference = useRef(null);

  useDebugValue('workking'+change)

  useLayoutEffect(() => {
    if (change == true) {
      const changeStyle = Object.assign(reference.current.style, {
        marginLeft: "18cm",
        marginTop: "-60px",
        background: "white",
      });
      console.log(changeStyle);
    }
  }, [change]);

  return[setChange, reference, change]
}

export { TestHook, Tool };

import React, { useEffect, useState } from "react";

function Input() {
  const [currentTime, setCurrentTime] = useState(null);

useEffect(()=> {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString());
},[])
  return (
    <div>
      <h1>{currentTime}</h1>
    </div>
  );
}

export default Input;

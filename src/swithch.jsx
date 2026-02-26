import React, { useState } from "react";
// import "./sw.css";
function Swithch() {
  const [save, set] = useState([]);
  const [a, b] = useState([]);


  return (
    <div className="head">
      <div className="second">
        <input type="" onChange={(e)=> {
            console.log(e.target.value);
            b(e.target.value)

        }} />
        <button
          onClick={() => {
            set([...save, {names:a}]);
            console.log(save.names);
          }}
        >
          click
        </button>
      </div>

      <div className="thred">
         {save.map((transform) => {
          console.log(transform.names, "workking");
          return <h1 className="c">{transform.names}</h1>; 
        })}
      
      </div>
    </div>
  );
}

export default Swithch;

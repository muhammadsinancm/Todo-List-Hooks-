import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [state, setState] = useState([]);

  const numbers = [1, 2, 3, 4, 5, 6];

  const numbersN = [
    { name: "one", number: 1 },
    { name: "tow", number: 2 },
    { name: "three", number: 3 },
  ];

  const Reduce = numbersN.reduce((acc, numbers) => {
    acc[numbers.number] = numbers.name;
    return acc;
  }, {});
  console.log(Reduce);

  useEffect(() => {
    const newArray = numbers.map((Equal) => Equal > 3);
    setState(newArray);
    console.log("workking" + newArray);
  }, []);

  const names = [
    { name: "one", number: 1, position: "top" },
    { name: "tow", number: 2, position: "second" },
    { name: "three", number: 3, position: "last" },
  ];

  return (
    <div>
      <h1>{JSON.stringify(state)}</h1>
      <h1>{JSON.stringify(Reduce)}</h1>
      {names.map((Transform, index) => {
        return (
          <div>
            <h1 key={index}>
              {Transform.name}:{Transform.number}:{Transform.position}
            </h1>
          </div>
        );
      })}
    </div>
  );
}

export default App;

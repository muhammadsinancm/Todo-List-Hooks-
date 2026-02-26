import React, { useState } from "react";
import "./Todos.css";

function App() {
  const [toDOS, setTODOS] = useState([]);
  const [toDo, setTodo] = useState("");

  return (
    <div className="app">
      <div className="mainHeading">
        <h1>ToDo List</h1>
      </div>
      <div className="subHeading">
        <br />
        <h2>Whoop, it's Wednesday 🌝 ☕ </h2> 
      </div>
      <div className="input">
        <input
          value={toDo}
          onChange={(e) => setTodo(e.target.value)}
          type="text"
          placeholder="🖊️ Add item..."
        />
        <i
          onClick={() =>
            setTODOS([...toDOS, { id: Date.now(), Obj: toDo, statas: false }])
          }
          className="fas fa-plus"
        ></i>
      </div>

      <div className="todos">
        {toDOS.map((objects) => {
          return (
            <div className="todo">
              <div className="left">
                <input
                  onChange={(e) => {
                    console.log(e.target.checked);
                    console.log(objects);
                    setTODOS(
                      toDOS.filter((FiltterValue) => {
                        if (FiltterValue.id === objects.id) {
                          console.log(FiltterValue.statas);

                          return [
                            ...toDOS,
                            (FiltterValue.statas = e.target.checked),
                          ];
                        }
                        return FiltterValue;
                      })
                    );
                  }}
                  value={objects.statas}
                  type="checkbox"
                  name=""
                  id=""
                />
                  <p>{objects.Obj}</p>
              </div>
              
              <div className="right">
                <i className="fas fa-times" onClick={()=> {
                   
                }}></i>
              </div>
            </div>
          );
        })}
        
        
        {toDOS.map((List) => {
          if (List.statas == true) {
            return <h1>{List.Obj}</h1>;
          }
          return null;
        })}
      </div>
    </div>
  );
}

export default App;

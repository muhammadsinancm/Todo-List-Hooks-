import React, { useEffect, useState } from "react";
import "./On.css";

function OnChage() {
  const [save, saved] = useState([]);
  const [state, setState] = useState("");
  const [event, setEvent] = useState("");
  const [timeA, setTime] = useState(null);
  const [but, setBut] = useState(true);
  const [text, setText] = useState("SaveText");
  const [che, setChe] = useState(true);
  const [dis, setDis] = useState(false);

  useEffect(() => {
    const times = new Date();
    const time = times.toLocaleTimeString();
    setTime(time);
  }, []);

  return (
    <div className="main">
      <div className="inputHead">
        <input
          className="input"
          value={state}
          onChange={(e) => setState(e.target.value)}
          type="text"
          onChangeCapture={(e) => {
            if (e && true) {
              console.log("workking");
              setEvent("prosesing");
            }
          }}
        />

        <h3 className="event">{event}</h3>

        <div className="box">
          <button
            className="button"
            onClick={() => {
              switch ("") {
                case "":
                  console.log("mpty");

                  saved([
                    ...save,
                    { name: state, id: Date.now(), statas: false },
                  ]);
                  setEvent(false);

                  setTime(new Date().toLocaleTimeString());
                  break;
                default:
                  break;
              }
              setBut(true), setChe(true), setDis(true);
            }}
          >
            save
          </button>
        </div>
      </div>

      <div className="saveDisplay">
        {save.map((change) => {
          console.log(change);
          console.log(change.id);

          return (
            <div className="secondHead">
              {dis && (
                <div className="Display">
                  <h5 className="time">{timeA}</h5>
                  <h2 className="text">{change.name}</h2>
                  <h6 className="content">{text}</h6>
                </div>
              )}

              {che && (
                <input
                  className="checkBox"
                  onChange={(e) => {
                    saved(
                      save.filter((boxBoolean) => {
                        if (boxBoolean.id === change.id) {
                          console.log(boxBoolean.statas);
                          return [
                            ...save,
                            (boxBoolean.statas = e.target.checked),
                          ];
                        }

                        return boxBoolean;
                      })
                    );
                  }}
                  type="checkbox"
                />
              )}

              {but && (
                <button
                  className="delete"
                  onClick={() => {
                    if (change.name && change.name) {
                      console.log(change);
                      return (
                        saved([{ change: false }]),
                        setTime(false),
                        setBut(false),
                        setText(false),
                        setChe(false),
                        setDis(false)
                      );
                    }
                  }}
                >
                  delete
                </button>
              )}
            </div>
          );
        })}
        {save.map((list) => {
          if (list.statas == true) {
            console.log(list.statas, "work");
            return <h1 className="list">{list.name}</h1>;
          }
        })}
      </div>
    </div>
  );
}

export default OnChage;

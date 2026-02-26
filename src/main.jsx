import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./super.css";
import App from "./App.jsx";
import Parent from "./parentTooltip.jsx";
import HeadMain from "./Head.jsx";
import ParentSecond from "./ParentSecond.jsx";
// import TodosApp from "./TodosApp.jsx";
import OnChage from "./OnChage.jsx";
import Input from "./input.jsx";
// import Swithch from "./swithch.jsx";


createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* <TodosApp /> */}
    <OnChage/>
    {/* <Input/>  */}
    {/* <Swithch/> */}
  </StrictMode>
);

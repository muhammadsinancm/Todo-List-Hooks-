import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Home() {
  const navigation = useNavigate();

  const navigationChecking = () => {
    // navigation("/about");
    navigation(1)
  };

  setTimeout(()=> {
   navigation('/about')
  }, 2000)

  return (
    <div>
      <h1>Home</h1>
      <Link to="/settings">Settings</Link>
      <Link to={"/about"}>about</Link>
      <button onClick={navigationChecking}>About Button</button>
    </div>
  );
}

export default Home;

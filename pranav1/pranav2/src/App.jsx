import React from "react";
import "./App.css";
import UserCard from "./UserCard";

function App() {
  return (
    <div id="root">
      <h1>Simple Profile Card</h1>
      <UserCard 
        name="Mr. GPK" 
        age={25} 
        bio="A passionate front-end developer who loves building creative UI projects."
      />
    </div>
  );
}

export default App;

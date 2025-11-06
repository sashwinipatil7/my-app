// src/Child.jsx
import React, { useContext } from "react";
import UserContext from "./UserContext";

function Child() {
  // Step 3: Consume data
  const user = useContext(UserContext);

  return (
    <div style={{backgroundColor:"yellow"}}>
      <h2>User Name: {user.name}</h2>
      <h3>City: {user.city}</h3>
    </div>
  );
}

export default Child;

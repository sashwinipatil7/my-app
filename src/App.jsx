import React from "react";
import Counter from"./component/Counter";

function App(){
  return (
    <div>
      <h1>simple counter App</h1>
      <Counter/>
      
      </div>
  );
}
export default App;

// import React from "react";

// import Counter from "./component/Counter";
// import 

// function App() {
//   return (
//     <div>
//       <h2> Simple useState example(counter) </h2>
//       <Counter /> {/* use the Counter component */}
//     </div>
//   );
// }

// export default App;
// import React, { useState } from "react";
// import Counter from "./component/Counter";

// function App(){
 
//   return(
//     <div>
//       <h2> example of useEffect(counter)</h2>
//        <Counter/>
//     </div>
//   );
// }
// export default App;

//use effect hook below code

// import { useState, useEffect } from "react";

// function App() {
//   const [users, setUsers] = useState([]);       // state to store data
//   const [loading, setLoading] = useState(true); // state to track loading

//   useEffect(() => {
//     // useEffect will run once when the component is mounted
//     console.log("useEffect called - fetching data...");

//     fetch("https://jsonplaceholder.typicode.com/users")
//       .then((response) => response.json())  // convert response to JSON
//       .then((data) => {
//         setUsers(data);     // store data in state
//         setLoading(false);  // stop loading spinner
//       })
//       .catch((error) => {
//         console.error("Error fetching data:", error);
//         setLoading(false);
//       });
//   }, []); // Empty dependency means this runs only once (like componentDidMount)

//   return (
//     <div>
//       <h2>User List</h2>

//       {loading ? (
//         <p>Loading...</p>
//       ) : (
//         <ul>
//           {users.map((user) => (
//             <li key={user.id}>
//               <strong>{user.name}</strong> — {user.email}
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// }

// export default App;

// //use context hook
// // src/App.jsx
// import React from "react";
// import UserContext from "./component/UserContext";
// import Child from "./component/Child";

// function App() {
//   const user = { name: "Ashwini", city: "Pune" };

//   return (
//     // Provide eWraps components and provides shared data
//     <UserContext.Provider value={user}>
//       <div>
//         <h2  style={{
//             backgroundColor: "pink"}}> useContext hook practice Example</h2>
//         <Child />
//       </div>
//     </UserContext.Provider>
//   );
// }

// export default App;

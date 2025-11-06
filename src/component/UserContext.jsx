
// the useContext(UserContext) gives direct access to the value ({ name: "Ashwini", city: "Pune" }).
import { createContext } from "react";


const UserContext = createContext();

export default UserContext;

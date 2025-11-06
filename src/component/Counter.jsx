import React,{useState} from "react";

function Counter(){
    const[count,setCount]=useState (0);
    return (
        <div>
            <h2> count:{count}</h2>
            <button onClick={()=>setCount(count+1)}>Increase</button>
             <button onClick={()=>setCount(count-1)}>Decrease</button>
            <button onClick={()=>setCount(0)}>Reset</button>
 
         </div>
    );

}
export default Counter;

//2=>useEffect

// import React,{useState,useEffect} from "react";
// function Counter(){
//     const [count,setCount]=useState(0);
//     useEffect(()=>{
//         console.log("useEffect called");
//         document.title=`We clicked${count} times`;
//     },[count]);
//     return(
//         <div>
//             <h2> Count:{count}</h2>
//             <button onClick={()=>setCount(count+1)}>Increase</button>
//             <button onClick={()=>setCount(count-1)}>Decrease</button>
//         </div>
//     );
// }
// export default Counter;
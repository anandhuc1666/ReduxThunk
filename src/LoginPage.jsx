
// import React, { useState } from "react";
// import { useDispatch } from "react-redux";
// import { login } from "./authSlice";
// import { useNavigate } from "react-router-dom";

// function LoginPage() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     dispatch(login({ email, password }));
//     navigate("/dashboard");
//   };

//   return (
//     <div>
//       <h1>Login Page</h1>
//       <form onSubmit={handleSubmit}>
//         <input
//           type="email"
//           placeholder="Enter Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//         />
//         <br />
//         <input
//           type="password"
//           placeholder="Enter Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required
//         />
//         <br />
//         <button type="submit">Login</button>
//       </form>
//     </div>
//   );
// }

// export default LoginPage;

import { login } from "./authSlice";
import {useDispatch } from "react-redux";
import React, { useState } from 'react'
import { useNavigate } from "react-router-dom";

function LoginPage() {
    const[email,setEmail]=useState("")
    const[password,setPassword]=useState("")
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const handle =(e)=>{
        e.preventDefault()
        dispatch(login({email,password}))
        navigate('/Dashboard') 
    }
  return (
    <div>
        <h1>login Page</h1>
        <form onSubmit={handle}>
        <input type="text" value={email} placeholder="your email" onChange={(e)=>setEmail(e.target.value)}/>
        <input type="text" value={password} placeholder="your password" onChange={(e)=>setPassword(e.target.value)}/>
        <button type="submit">send</button>
        </form>
    </div>
  )
}

export default LoginPage
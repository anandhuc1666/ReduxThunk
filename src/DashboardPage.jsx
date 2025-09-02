// // src/pages/DashboardPage.js
// import React from "react";
// import { useSelector, useDispatch } from "react-redux";
// import { logout } from "./authSlice";
// import { useNavigate } from "react-router-dom";

// function DashboardPage() {
//   const user = useSelector((state) => state.auth.user);
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     dispatch(logout());
//     navigate("/");
//   };

//   if (!user) {
//     return <h2>No user logged in. Please login first.</h2>;
//   }

//   return (
//     <div>
//       <h1>Dashboard</h1>
//       <p>Email: {user.email}</p>
//       <p>Password: {user.password}</p>
//       <button onClick={handleLogout}>Logout</button>
//     </div>
//   );
// }

// export default DashboardPage;
import React from 'react'
import { useSelector } from 'react-redux'

function DashboardPage() {
    const user = useSelector((state)=>state.auth.user);
  return (
    <div>
       <p>Email:{user.email}</p>
       <p>Password:{user.password}</p>
    </div>
  )
}

export default DashboardPage
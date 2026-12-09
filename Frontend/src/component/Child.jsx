 import React from 'react'
 
 const Child = ({name, email, mobile, mark, isActive, dept}) => {
   return (
     <div>
        <h1>Name : {name}</h1>
        <p>Email : {email}</p>
        <p>Mobile : {mobile}</p>
        <h2>Department </h2>
        <p>Programming Language: {dept.PL}</p>
        <p>Stack: {dept.Stack}</p>
        {mark.map((m, index) =>  <p key={index}>{"Mark " + (index + 1) + ": " + m}</p>)}
    
        <p>Status: {isActive ? "Active" : "Inactive"}</p>
     </div>
   )
 }
 
 export default Child
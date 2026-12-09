 import React from 'react'
 import Child from './Child'
 const Parent = () => {
   return (
<div>
     <Child name = "Keerthi"
     email = "keerthimathi17@gmail.com"
     mobile = {9876543210}
     mark = {[90, 80, 70]} 
     dept = {
        {
            PL : "Javascript",
            Stack : "MERN"
        }
     }
     isActive = {true}
     />

     <Child name = "Dividh"
     email = "dividh@gmail.com"
     mobile = {9876543211}
     mark = {[95, 85, 75]}
     dept = {
        {
            PL : "Python",
            Stack : "Django"
        
     }}
     isActive = {false} />
</div>
   )
 }
 
 export default Parent
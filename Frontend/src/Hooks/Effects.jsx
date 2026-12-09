 import React,{useEffect,useState} from 'react'
 
 const Effects = () => {
    const [count,setCount] = useState(0);
    const [like,setLike] = useState(false);
    useEffect(() => {
      
        console.log("Component rendered");
    },[count]);
    


   return (
   

     <div>
       <h1>Count :{count} </h1>
      <p>Count : {count}</p>
      <button onClick={()=>setCount(count+1)}>Increment</button>
      <p>Like : {like}</p>
      <button onClick={()=>setLike(like+1


      )}>Increment</button>
     
     </div>
   )
 }
 
 export default Effects
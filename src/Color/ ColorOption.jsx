import React, { useState } from "react";

function ColorOption(){
  const [color,setColor] =useState("Black")
 return(
   <div>
     <button onClick={() => setColor("Red")}>Red</button>
     <button onClick={() => setColor("Black")}>Black</button>
     <button onClick={() => setColor("white")}>white</button>
     <button onClick={() => setColor("Orange")}>Orange</button>
        <div
           style={{
          width: "100%",
           height: "200px",
           background: color ,
           
        }}
         ></div>

   </div>
 )
}
export default ColorOption
import react ,{ useState } from "react"

function Show(){
  const [show,setShow] = useState(true)
  return(
    <div>
    {show && <h1>hiiiiiiiiiii</h1>}
    <button onClick={()=> setShow(!show)}>{show ? "show" : "hide"}</button>
    </div>
  )
}
export default Show
import { useState } from "react"
function App(){
  let [count,setCount] = useState(0)
  
  function inc(){
    setCount(count +1)
  }
  function dec(){
    setCount(count -1)
  }

  return(
    <>
    <h1>{count}</h1>
    <button onClick={inc}>inc</button>
    <button onClick={dec}>dec</button>
    </>
  )
}
export default App 
import { useState } from "react";

function App() {

  let [task, setTask] = useState({
    name: "",

  });

  let [recodes, setRecords] = useState([])

  let changeTask = (e) => {
    let n = e.target.name;
    let v = e.target.value;
    setTask({
      ...task,
      [n]: v,

    })
  }
  let handleSubmit = () => {
    setRecords([...recodes, task])
  }

  return (
    <>
      <h1>TODO APP</h1>

      <label>Enter task</label> <input type="text" name="name" value={task.name} onChange={changeTask} placeholder="Enter task" /> <br /><br />

      <button onClick={handleSubmit}>Submit</button>
      <h3>Task list</h3>


      {
        recodes.map((v, i) => {
          return (
            <div>
              <h4>Task Name - {v.name}</h4>
            </div>
          )
        }
        )
      }



    </>
  )
}

export default App;
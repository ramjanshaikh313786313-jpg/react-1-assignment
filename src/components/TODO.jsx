import { useState } from "react";
import "./TODO.css";

function App() {

  let [task, setTask] = useState({
    name: "",

  });

  let [recodes, setRecords] = useState([])
    let [isEdit, setIsEdit] = useState(false);
    let [saveIndex, setSaveIndex] = useState(null);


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
  let handleDelete = (index) => {
    recodes.splice(index, 1);
    setRecords([...recodes])
  }
  let handleEdit = (index) => {
    let val = recodes[index]
    setTask({
      name: val.name,
    })
    setIsEdit(true)
    setSaveIndex(index)

  }
    let handleUpdate = () => {
    recodes[saveIndex] = task;
    setRecords([...recodes])
    setTask({
      name: '',
    })
    setIsEdit(false)
    setSaveIndex(null)
  }

  return (
    <div className="todo-container">
      <div className="box">
        <h1>TODO APP</h1>

        <label>Enter task</label> <input type="text" name="name" value={task.name} onChange={changeTask} placeholder="Enter task" /> <br /><br />

        { !isEdit &&<button onClick={handleSubmit}>Submit</button>}
        {isEdit &&<button onClick={handleUpdate}>Update</button>}
        <h3>Task list</h3>


        {
          recodes.map((v, i) => {
            return (
              <div>
                <h4>Task Name - {v.name}</h4>
                <button onClick={() => handleDelete(i)}>Delete</button>
                <button onClick={() => handleEdit(i)}>Edit</button>
              </div>
            )
          }
          )
        }
      </div>
    </div>
  )
}

export default App;
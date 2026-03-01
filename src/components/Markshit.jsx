import { useState } from "react";
import "./Markshit.css";

function App() {
  let [name, setName] = useState("");
  let [saveIndex, setSaveIndex] = useState(null);
  let [isEdit, setIsEdit] = useState(false);
  
  let [marks, setMarks] = useState({
    english: 0,
    math: 0,
    science: 0,                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          
    history: 0,
  });
  let [recodes, setRecords] = useState([]); 
  let changeName = (e) => {
    setName(e.target.value)
  }
  let handelMarks = (e) => {
    let n = e.target.name;
    let v = e.target.value;
    setMarks({
      ...marks,
      [n]: v
    })
  }
  let Totalmarks = (e) => {
    console.log("submit", marks)
    setRecords([...recodes, marks])  
  }
  let handleDelete = (index) => {
    recodes.splice(index, 1);
    setRecords([...recodes])
  }
  let handleEdit = (index) => {
    let val = recodes[index]
    setMarks({
      english: val.english,
      math: val.math,
      science: val.science,
      history: val.history,
      name: val.name
    })
    setIsEdit(true)
    setSaveIndex(index)
  }
    let handleUpdate = () => {
    let updatedRecords = [...recodes];
    updatedRecords[saveIndex] = marks;
    setRecords(updatedRecords);
    setIsEdit(false);
  }

  return (
    <div className="marks-container">
      <div className="box">
        <h1>Marks Sheet</h1>
        <label>Name</label><input type="text" value={marks.name} onChange={changeName} placeholder="enter your name" /> <br /> <br />
        <h3>English</h3>
        <input type="number" name="english" value={marks.english} onChange={handelMarks} placeholder="enter marsk" />
        <h3>Math</h3>
        <input type="number" name="math" value={marks.math} onChange={handelMarks} placeholder="enter marsk" />
        <h3>Science</h3>
        <input type="number" name="science" value={marks.science} onChange={handelMarks} placeholder="enter marsk" />
        <h3>History</h3>
        <input type="number" name="history" value={marks.history} onChange={handelMarks} placeholder="enter marsk" /> <br /> <br />
        {!isEdit && <button onClick={Totalmarks}>Total Marks</button>}
        {isEdit && <button onClick={handleUpdate}>Update</button>}
        <h3>marks</h3>

        
            <div className="records-container">
          {
            recodes.map((v, idx) => {
              return (
                <div key={idx} className="record-box">
                  <p>English = {v.english}</p>
                  <p>Math = {v.hindi}</p>
                  <p>Science = {v.science}</p>
                  <p>History = {v.history}</p>
                  <button onClick={handleDelete}>Delete</button>
                  <button onClick={() => handleEdit(idx)}>Edit</button>
                </div>
              )
            })
          }
        </div>
      </div>
    </div>
  )
}
export default App;
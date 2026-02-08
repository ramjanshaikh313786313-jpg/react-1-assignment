import { useState } from "react";
function App() {
  let [name, setName] = useState("");
  

  let [marks, setMarks] = useState({
    english: 0,
    math: 0,
    scince: 0,                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          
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

  return (
    <>
      <label>Name</label><input type="text" value={marks.name} onChange={changeName} placeholder="enter your name" /> <br /> <br />
      <h3>English</h3>
      <input type="number" name="english" value={marks.english} onChange={handelMarks} placeholder="enter marsk" />
      <h3>Math</h3>
      <input type="number" name="math" value={marks.math} onChange={handelMarks} placeholder="enter marsk" />
      <h3>Science</h3>
      <input type="number" name="science" value={marks.science} onChange={handelMarks} placeholder="enter marsk" />
      <h3>History</h3>
      <input type="number" name="history" value={marks.history} onChange={handelMarks} placeholder="enter marsk" /> <br /> <br />
      <button onClick={Totalmarks}>Total Marks</button>
      <h3>marks</h3>

      
      <div style={{ display: "flex", gap: "10px" }}>
        {
          recodes.map((v) => {
            return (
              <>
                <div style={{ border: "2px solid black" }}>
                  <p>English = {v.english}</p>
                  <p>Math = {v.hindi}</p>
                  <p>Science = {v.science}</p>
                  <p>History = {v.history}</p>
                </div>
              </>
            )
          })
        }
      </div>

    </>
  )
}
export default App;
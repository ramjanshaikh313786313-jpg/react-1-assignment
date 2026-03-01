import { useState } from "react";
import "./Expense.css";

function App() {
  let [saveIndex, setSaveIndex] = useState(null);
  let [budget, setBudget] = useState(10000)
  let [isEdit, setIsEdit] = useState(false);

  let [expense, setExpense] = useState({
    name: '',
    spent: 0,
    category: ''
  });

  let [records, setRecords] = useState([]);

  let handleChange = (e) => {
    let n = e.target.name;
    let v = e.target.value;
    setExpense({
      ...expense,
      [n]: v
    })
  }

  let handleSubmit = () => {
    if (!expense.name || !expense.spent || !expense.category) return;
    let newRecords = [...records, expense];
    setRecords(newRecords);
    setBudget(budget - Number(expense.spent));
    setExpense({
      name: '',
      spent: '',
      category: ''
    });
  }


  let handleDelete = (index) => {
    let val = records[index]
    records.splice(index, 1);
    setRecords([...records]);
    setBudget(budget + Number(val.spent))
  }

  let handleEdit = (index) => {
    let val = records[index]
    setExpense({
      name: val.name,
      spent: val.spent,
      category: val.category
    })
    setIsEdit(true)
    setSaveIndex(index)
  }

  let handleUpdate = () => {
    records[saveIndex] = expense;
    setRecords([...records])
    setExpense({
      name: '',
      spent: '',
      category: ''
    })
    setIsEdit(false)
    setSaveIndex(null)
  }


  return (
    <>
      <div className="expense-container">
        <label>
          <h1>Total Budget - {budget}</h1>
        </label>
        <br /><br />
        <label> Name <input type="text" name='name' value={expense.name} onChange={handleChange} /> </label>
        <br /><br />
        <label>Category<select name="category" value={expense.category} onChange={handleChange}>
          <option value="">Select Category</option>
          <option value="Food">Food</option>
          <option value="Travel">Travel</option>
          <option value="Shopping">Shopping</option>
          <option value="Loan">Loan</option>
          <option value="Others">Others</option>
          <option value="Rent">Rent</option>
        </select>
        </label>
        <br /><br />
        <label> Expense <input type="number" name="spent" value={expense.spent} onChange={handleChange} /></label>

        <br /><br />
        {!isEdit && <button onClick={handleSubmit} style={{ margin: "10px" }}>submit</button>}
        {isEdit && <button onClick={handleUpdate}>update</button>}

      </div>

      <div className="records-list">
        {
          records.map((v, i) => {
            return (
              <div key={i} className="record-item">
                <h1>name - {v.name} </h1>
                <h2>spent - {v.spent}</h2>
                <h3>category - {v.category}</h3>
                <button onClick={() => handleEdit(i)}>edit</button>
                <button onClick={() => handleDelete(i)}>Delete</button>
              </div>
            )
          }
          )
        }
      </div>
    </>
  );
}

export default App;
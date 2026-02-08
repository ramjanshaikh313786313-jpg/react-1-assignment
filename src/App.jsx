import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Markshit from "./components/Markshit";
import Counter from "./components/Counter";
import TODO from "./components/TODO";
import Expense from "./components/Expense";
import Home from "./components/Home";
function App() {
  return (
    <>
      <BrowserRouter>
        <nav>
          <Link to={"/"}>Home </Link>
          <Link to={"/TODO"}>TODO </Link>
          <Link to={"/markshit"}>Markshit </Link>
          <Link to={"/counter"}>Counter </Link>
          <Link to={"/expense"}>Expense </Link>
        </nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/TODO" element={<TODO />} />
          <Route path="/markshit" element={<Markshit />} />
          <Route path="/counter" element={<Counter />} />
          <Route path="/expense" element={<Expense />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}
export default App;
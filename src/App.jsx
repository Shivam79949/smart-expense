import { useState } from "react"
// import reactLogo from "./assets/react.svg"
// import viteLogo from "/vite.svg"
import "./App.css"
// import Header from "./components/Header"
// import Footer from "./components/Footer"
// import AddExpense from "./components/expense/AddExpense"
// import { ToastContainer } from "react-toastify"

import { BrowserRouter,Routes,Route } from "react-router"
import Home from"./pages/Home"
import About from "./pages/About"
import Login from "./pages/Login";
import Layout from "./pages/Layout";
import AddExpensePage from "./pages/AddExpense";
import ViewExpenses from "./pages/ViewExpenses";

function App() {
  const [count, setCount] = useState(0)

  return (
    // <div>
    //   <ToastContainer />
    //   <Header />

    //   <div>
    //     <AddExpense />
    //   </div>

    //   <Footer />
    // </div>
    <BrowserRouter>
    <Routes>
      <Route path="/"element={<Layout/>}>
      <Route path="" element={<Home />} />
      <Route path="about" element={<About />} />
      <Route path="login" element={<Login />} />
      <Route path="add-expense" element={<AddExpensePage />} />
      <Route path="view-expense" element={<ViewExpenses />} />
      </Route>
    </Routes>
    </BrowserRouter>
  )
}
export default App

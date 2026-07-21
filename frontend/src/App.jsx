import {Routes, Route} from "react-router-dom"
import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import Dashboard from "./pages/Dashboard"
import Users from "./pages/Users"
import Tasks from "./pages/Tasks"
import CreateTask from "./pages/CreateTask"
import EditTask from "./pages/EditTask"
import CreateUser from "./pages/CreateUser"

function App() {
  return (
    <>
      <Navbar />
      <div className="container">
        <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/dashboard" element={<Dashboard />}/>
        <Route path="/users" element={<Users />}/>
        <Route path="/tasks" element={<Tasks />}/>
        <Route path="/create-task" element={<CreateTask />}/>
        <Route path="/edit-task/:id" element={<EditTask />}/>
        <Route path="/create-user" element={<CreateUser />}/>
      </Routes>
      </div>
    </>
  )
}
export default App
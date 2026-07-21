import {Link} from "react-router-dom"

function Navbar() {
    return (
        <nav>
            <Link to="/">Home</Link> | {" "}
            <Link to="/dashboard">Dashboard</Link> | {" "}
            <Link to="/users">Users</Link> | {" "}
            <Link to="/tasks">Tasks</Link> | {" "}
            <Link to="/create-task">Create Task</Link> | {" "}
        </nav>
    )
}
export default Navbar
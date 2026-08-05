import "./Dashboard.css"
import {useState, useEffect} from "react"
import axios from "axios"
import { FaTasks, FaHourglassHalf, FaClipboardList, FaCheckCircle, FaUsers } from "react-icons/fa"
import { Link } from "react-router-dom"

function Dashboard() {
    const [users, setUsers] = useState([])
    const [tasks, setTasks] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    useEffect(()=>{
        getDashboardData()
    },[])
    async function getDashboardData(){
        try{
            setLoading(true)
            const [usersResponse,tasksResponse] = await Promise.all([
                axios.get("https://team-task-board-iwge.onrender.com/users"),
                axios.get("https://team-task-board-iwge.onrender.com/tasks")
            ])
            setUsers(usersResponse.data)
            setTasks(tasksResponse.data)
            setError("")
        } catch(error) {
            console.error(error)
            setError("Unable to connect to the server")
        } finally {
            setLoading(false)
        }
    }
    if (loading) {
        return <h2>Loading Dashboard...</h2>
    }
    if (error){
        return <h2>{error}</h2>
    }
    const totalUsers = users.length
    const totalTasks = tasks.length
    const todoTasks = tasks.filter(
        task=>task.status === "Todo"
    ).length
    const inProgressTasks = tasks.filter(
        task=>task.status === "In Progress"
    ).length
    const doneTasks = tasks.filter(
        task=>task.status === "Done"
    ).length

    return (
        <div className="dashboard-container">
            <div className="dashboard-header">
                <h1>Dashboard</h1>
                <p>
                    Welcome back! Here's your team overview.
                </p>
            </div>
            <div className="stats-grid">
                <div className="stat-card">
                    <FaTasks className="card-icon" />
                    <h3>Total Tasks</h3>
                    <h2>{totalTasks}</h2>
                </div>

                <div className="stat-card">
                    <FaClipboardList className="card-icon" />
                    <h3>Todo</h3>
                    <h2>{todoTasks}</h2>
                </div>

                <div className="stat-card">
                    <FaHourglassHalf className="card-icon" />
                    <h3>In Progress</h3>
                    <h2>{inProgressTasks}</h2>
                </div>

                <div className="stat-card">
                    <FaCheckCircle className="card-icon" />
                    <h3>Done</h3>
                    <h2>{doneTasks}</h2>
                </div>

                <div className="stat-card">
                    <FaUsers className="card-icon" />
                    <h3>Users</h3>
                    <h2>{totalUsers}</h2>
                </div>
            </div>

            <div className="recent-tasks">
                <h2>Recent Tasks</h2>
                <table>
                    <thead>
                        <tr>
                            <th>Task</th>
                            <th>Status</th>
                            <th>Due Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        {tasks.map((task)=>(
                            <tr key={task.id}>
                                <td>{task.title}</td>
                                <td>{task.status}</td>
                                <td>{task.due_date}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="dashboard-button">
                <Link to="/tasks">
                    <button>
                        View All Tasks
                    </button>
                </Link>
            </div>
        </div>
    )
}
export default Dashboard
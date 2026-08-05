import { useEffect, useState } from "react"
import axios from "axios"
import "./Tasks.css"

function Tasks() {
    const [tasks,setTasks]=useState([])
    const [loading, setLoading]=useState(true)
    const [error, setError]=useState("")
    useEffect(()=>{
        getTasks();
    },[])
    async function getTasks() {
        try {
            setLoading(true)
            const response = await axios.get("https://team-task-board-iwge.onrender.com/tasks")
            setTasks(response.data)
            setError("")
        } catch(error) {
            setError("Unable to connect to the server.")
        } finally {
            setLoading(false)
        }
    }
    async function updateTaskStatus(task, newStatus) {
    try {
        await axios.put(
            `https://team-task-board-iwge.onrender.com/tasks/${task.id}`,
            {
                ...task,
                status: newStatus
            }
        )
        getTasks()
    } catch (error) {
        alert("Unable to update task.")
        }
    }

    if (loading) {
        return <h2>Loading tasks...</h2>
    }
    if (error) {
        return <h2>{error}</h2>
    }

    const todoTasks = tasks.filter((task) => task.status.toLowerCase()==="todo")
    const inProgressTasks = tasks.filter((task) => task.status.toLowerCase()==="in progress")
    const doneTasks = tasks.filter((task) => task.status.toLowerCase()==="done")

    return (
        <div className="tasks-container">
            <h1>Team Task Board</h1>
            <div className="kanban-board">
                <div className="kanban-column">
                    <h2>Todo</h2>
                    {todoTasks.map((task) => (
                        <div key={task.id} className="task-card">
                            <h3>{task.title}</h3>
                            <p>
                                <strong>Description:</strong> {task.description}
                            </p>
                            <p>
                                <strong>Assigned to:</strong> {task.assigned_to}
                            </p>
                            <p>
                                <strong>Due Date:</strong> {task.due_date}
                            </p>

                            <div className="task-buttons">
                                <button
                                    className="start-btn"
                                    onClick={() => updateTaskStatus(task, "In Progress")}
                                >
                                    Start
                                </button>
                                <button className="complete-btn" disabled>
                                    Complete
                                </button>
                            </div>
                        </div>     
                    ))}
                </div>

                <div className="kanban-column">
                    <h2>In Progress</h2>
                    {inProgressTasks.map((task) => (
                        <div key={task.id} className="task-card">
                            <h3>{task.title}</h3>
                            <p>
                                <strong>Description:</strong> {task.description}
                            </p>
                            <p>
                                <strong>Assigned to:</strong> {task.assigned_to}
                            </p>
                            <p>
                                <strong>Due Date:</strong> {task.due_date}
                            </p>

                            <div className="task-buttons">
                                <button 
                                    className="back-btn"
                                    onClick={() => updateTaskStatus(task, "Todo")}>
                                    Back
                                </button>
                                <button 
                                    className="complete-btn"
                                    onClick={() => updateTaskStatus(task, "Done")}>
                                    Complete
                                </button>
                            </div>
                        </div>     
                    ))}
                </div>

                <div className="kanban-column">
                    <h2>Done</h2>
                    {doneTasks.map((task) => (
                        <div key={task.id} className="task-card">
                            <h3>{task.title}</h3>
                            <p>
                                <strong>Description:</strong> {task.description}
                            </p>
                            <p>
                                <strong>Assigned to:</strong> {task.assigned_to}
                            </p>
                            <p>
                                <strong>Due Date:</strong> {task.due_date}
                            </p>
                            <div className="task-buttons">
                                <button 
                                    className="reopen-btn"
                                    onClick={() => updateTaskStatus(task, "In Progress")}>
                                    Reopen
                                </button>
                                <button className="completed-btn" disabled>
                                    Completed
                                </button>
                            </div>
                        </div>     
                    ))}
                </div>
            </div>
        </div>
    )
}
export default Tasks
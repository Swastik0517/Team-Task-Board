import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"
import "./Users.css"

function Users() {
    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const navigate = useNavigate()

    useEffect(() => {
        getUsers()
    }, [])
    async function getUsers() {
        try {
            setLoading(true)
            const response = await axios.get("https://team-task-board-iwge.onrender.com/users")
            setUsers(response.data);
            setError("")
        } catch (error) {
            console.error(error)
            setError("Unable to connect to the server.")
        } finally {
            setLoading(false)
        }
    }
    if (loading) {
        return <h2>Loading users...</h2>
    }
    if (error) {
        return <h2>{error}</h2>
    }

    return (
        <div className="users-container">
            <div className="users-header">
                <h1>Users</h1>
                <button
                    className="add-btn"
                    onClick={() => navigate("/create-user")}>
                    + Add User
                </button>
            </div>

            <table className="users-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Contact</th>
                        <th>Email</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user) => (
                        <tr key={user.id}>
                            <td>{user.id}</td>
                            <td>{user.name}</td>
                            <td>{user.contact}</td>
                            <td>{user.email}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
export default Users
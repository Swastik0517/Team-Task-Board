import "./Home.css"
import { FaClipboardList } from "react-icons/fa"
import { Link } from "react-router-dom"

function Home() {
    return (
        <div className="home-container">
            <div className="home-card">
                <div className="home-icon">
                    <FaClipboardList />
                </div>

                <h1>Team Task Board</h1>
                
                <p>
                    Organize tasks, manage your team, and get work done together.
                </p>
                
                <div className="home-buttons">
                    <Link to="/dashboard">
                        <button className="primary-btn">
                            Go to Dashboard
                        </button>
                    </Link>

                    <Link to="/create-task">
                        <button className="secondary-btn">
                            Create Task
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    )
}
export default Home
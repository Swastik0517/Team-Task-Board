import { useForm } from "react-hook-form"
import { useNavigate } from "react-router-dom"
import axios from "axios"
import "./CreateUser.css"

function CreateUser() {
    const navigate = useNavigate();
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm()
    const onSubmit = async (data) => {
        try {
            const response = await axios.post(
                "https://team-task-board-iwge.onrender.com/users",
                {
                    ...data,
                    id: Number(data.id)
                }
            )
            alert(response.data.message)
            reset()
            navigate("/users")
        }
        catch (error) {
            if (error.response) {
                alert(error.response.data.detail)
            } else {
                alert("Unable to connect to the server.")
            }
        }
    }

    return (
        <div className="create-user-container">
            <div className="create-user-card">
                <h1>Create User</h1>
                <p className="subtitle">
                    Enter user details below.
                </p>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="form-group">
                        <label>User ID</label>
                        <input
                            type="number"
                            placeholder="Enter User ID"
                            {...register("id", {
                                required: "User ID is required",
                                min: {
                                    value: 1,
                                    message: "User ID must be greater than 0"
                                }
                            })}/>
                        {errors.id && (
                            <p className="error">
                                {errors.id.message}
                            </p>
                        )}
                    </div>
                    <div className="form-group">
                        <label>Name</label>
                        <input
                            type="text"
                            placeholder="Enter Name"
                            {...register("name", {
                                required: "Name is required",
                                minLength: {
                                    value: 3,
                                    message: "Name must be at least 3 characters"
                                }
                            })}/>
                        {errors.name && (
                            <p className="error">
                                {errors.name.message}
                            </p>
                        )}
                    </div>
                    <div className="form-group">
                        <label>Contact</label>
                        <input
                            type="tel"
                            placeholder="Enter Contact Info."
                            {...register("contact", {
                                required: "Contact is required",
                                minLength: {
                                    value: 10,
                                    message: "Enter valid contact info"
                                }
                            })}/>
                        {errors.contact && (
                            <p className="error">
                                {errors.contact.message}
                            </p>
                        )}
                    </div>
                    <div className="form-group">
                        <label>Email</label>
                        <input
                            type="email"
                            placeholder="Enter Email"
                            {...register("email", {
                                required: "Email is required",
                                pattern: {
                                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                    message: "Enter a valid email address"
                                }
                            })}/>
                        {errors.email && (
                            <p className="error">
                                {errors.email.message}
                            </p>
                        )}
                    </div>

                    <button
                        type="submit"
                        className="submit-btn">
                        Add User
                    </button>
                </form>
            </div>
        </div>
    )
}
export default CreateUser;
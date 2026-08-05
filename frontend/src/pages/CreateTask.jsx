import { useForm } from "react-hook-form"
import "./CreateTask.css"
import axios from "axios"

function CreateTask() {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors } 
    } = useForm();
    const onSubmit = async (data) => {
    try {
        const response = await axios.post(
            "https://team-task-board-iwge.onrender.com/tasks",
            {
                ...data,
                id: Number(data.id),
                assigned_to: Number(data.assigned_to)
            }
        );
        alert(response.data.message);
        reset();
    }
    catch (error) {
        if (error.response) {
            alert(error.response.data.detail);
        } else {
            alert("Unable to connect to server.");
        }
    }}
    
    return (
        <div className="create-task-container">
            <div className="create-task-card">
                <h1>Create Task</h1>
                <p className="subtitle">
                    Fill in the details below to create a new task
                </p>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="form-group">
                        <label>Task ID</label>
                        <input 
                            type="number"
                            placeholder="Enter Task ID"
                            {...register("id",{
                                required: "Task ID is required"
                            })}/>
                        {errors.id && (
                            <p className="error">
                                {errors.id.message}
                            </p>
                        )}
                    </div>
                    <div className="form-group">
                        <label>Title</label>
                        <input
                            type="text"
                            placeholder="Enter Task Title"
                            {...register("title",{
                                required:"Title is required",
                                minLength:{
                                    value:3,
                                    message:"Title must be at least 3 characters"
                                }
                            })}/>
                        {errors.title && (
                            <p className="error">
                                {errors.title.message}
                            </p>
                        )}
                    </div>
                    <div className="form-group">
                        <label>Description</label>
                        <textarea
                            rows="4"
                            placeholder="Enter Task Description"
                            {...register("description",{
                                required:"Description is required"
                            })}/>
                        {errors.description && (
                            <p className="error">
                                {errors.description.message}
                            </p>
                        )}
                    </div>
                    <div className="form-group">
                        <label>Status</label>
                        <select
                            {...register("status",{
                                required:"Status is required"
                            })}>
                            <option value="">Select Status</option>
                            <option value="Todo">Todo</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Done">Done</option>    
                        </select>
                        {errors.status && (
                            <p className="error">
                                {errors.status.message}
                            </p>
                        )}
                    </div>
                    <div className="form-group">
                        <label>Assigned User</label>
                        <input
                            type="number"
                            placeholder="Enter User ID"
                            {...register("assigned_to",{
                                required:"Assigned User ID is required",
                                min:{
                                    value:1,
                                    message:"User ID must be greater than 0"
                                }
                            })}/>
                        {errors.assigned_to && (
                            <p className="error">
                                {errors.assigned_to.message}
                            </p>
                        )}
                    </div>
                    <div className="form-group">
                        <label>Due Date</label>
                        <input
                            type="date"
                            {...register("due_date",{
                                required:"Due Date required"
                            })}/>
                        {errors.due_date && (
                            <p className="error">
                                {errors.due_date.message}
                            </p>
                        )}
                    </div>
                    <button className="submit-btn" type="submit">
                        Create Task
                    </button>
                </form>
            </div>
        </div>
    )
}    
export default CreateTask;
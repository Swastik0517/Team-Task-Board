from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from schemas import User, Task
from data import users, tasks

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "https://team-task-board-two.vercel.app",
        "https://team-task-board-git-main-swastik518.vercel.app",
        "https://team-task-board-r88lx67x9-swastik518.vercel.app",],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "Welcome to Team Task Board API"}

@app.post("/users")
def create_user(user: User):
    for existing_user in users:
        if existing_user.id == user.id:
            raise HTTPException(
                status_code=400,
                detail="User ID already exists"
            )
    users.append(user)
    return {
        "message": "User created successfully",
        "user": user
    }

@app.get("/users")
def get_users():
    return users

@app.get("/users/{id}")
def get_user(id: int):
    for user in users:
        if user.id == id:
            return user
    raise HTTPException(
        status_code=404,
        detail="User not found"
    )

@app.put("/users/{id}")
def update_user(id: int, updated_user: User):
    for index, user in enumerate(users):
        if user.id == id:
            users[index] = updated_user
            return {
                "message": "User updated successfully",
                "user": updated_user
            }
    raise HTTPException(
        status_code=404,
        detail="User not found"
    )

@app.delete("/users/{id}")
def delete_user(id: int):
    for index, user in enumerate(users):
        if user.id == id:
            deleted_user = users.pop(index)
            return {
                "message": "User deleted successfully",
                "user": deleted_user
            }
    raise HTTPException(
        status_code=404,
        detail="User not found"
    )

@app.post("/tasks")
def create_task(task: Task):
    for existing_task in tasks:
        if existing_task.id == task.id:
            raise HTTPException(
                status_code=400,
                detail="Task ID already exists"
            )
    tasks.append(task)
    return {
        "message": "Task created successfully",
        "task": task
    }

@app.get("/tasks")
def get_tasks():
    return tasks

@app.get("/tasks/{id}")
def get_task(id: int):
    for task in tasks:
        if task.id == id:
            return task
    raise HTTPException(
        status_code=404,
        detail="Task not found"
    )

@app.put("/tasks/{id}")
def update_task(id: int, updated_task: Task):
    for index, task in enumerate(tasks):
        if task.id == id:
            tasks[index] = updated_task
            return {
                "message": "Task updated successfully",
                "task": updated_task
            }
    raise HTTPException(
        status_code=404,
        detail="Task not found"
    )

@app.delete("/tasks/{id}")
def delete_task(id: int):
    for index, task in enumerate(tasks):
        if task.id == id:
            deleted_task = tasks.pop(index)
            return {
                "message": "Task deleted successfully",
                "task": deleted_task
            }
    raise HTTPException(
        status_code=404,
        detail="Task not found"
    )

@app.get("/tasks/status/{status}")
def get_tasks_by_status(status: str):
    filtered_tasks = []
    for task in tasks:
        if task.status.lower() == status.lower():
            filtered_tasks.append(task)
    return filtered_tasks

@app.get("/tasks/user/{user_id}")
def get_tasks_by_user(user_id: int):
    filtered_tasks = []
    for task in tasks:
        if task.assigned_to == user_id:
            filtered_tasks.append(task)
    return filtered_tasks
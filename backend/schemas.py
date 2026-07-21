from pydantic import BaseModel

class User(BaseModel):
    id: int
    name: str
    contact: str
    email: str

class Task(BaseModel):
    id: int
    title: str
    description: str
    status: str
    assigned_to: int
    due_date: str
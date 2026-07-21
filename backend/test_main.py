from fastapi.testclient import TestClient
from main import app

client = TestClient(app)

def test_home():
    response = client.get("/")
    assert response.status_code == 200
    assert response.json() == {
        "message":"Welcome to Team Task Board API"
    }

def test_create_user():
    response = client.post(
        "/users",
        json={
            "id":1,
            "name":"Swaze",
            "email":"swaze@gmail.com"
        }
    )
    assert response.status_code == 200
    assert response.json()["message"] == "User created successfully"

def test_get_users():
    response = client.get("/users")
    assert response.status_code == 200
    assert len(response.json()) > 0

def test_create_task():
    response = client.post(
        "/tasks",
        json={
            "id":101,
            "title":"API",
            "description":"Build API",
            "status":"Incomplete",
            "assigned_to":1,
            "due_date":"30/12/2026"
        }
    )
    assert response.status_code == 200
    assert response.json()["message"] == "Task created successfully"
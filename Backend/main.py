from fastapi import FastAPI, Depends,HTTPException
from pydantic import BaseModel
from database import SessionLocal,engine
from models import Todo, Base
from fastapi.middleware.cors import CORSMiddleware

Base.metadata.create_all(bind=engine)
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_db():
    db=SessionLocal()
    try:
        yield db
    finally:        
        db.close()

@app.get("/todos")
def read_todos(db=Depends(get_db)):
    todos=db.query(Todo).all()
    return todos

class TodoCreate(BaseModel):
    title: str
    completed: bool = False

@app.post("/todos")
def create_todo(new_todo:TodoCreate, db=Depends(get_db)):
    db_todo=Todo(title=new_todo.title, completed=new_todo.completed)
    db.add(db_todo)
    db.commit()
    return {"message":"Todo created successfully"}

class TodoUpdate(BaseModel):
    title: str
    completed: bool = False

@app.put("/todos/{todo_id}")
def update_todo(todo_id:int, updated_todo:TodoUpdate, db=Depends(get_db)):  
    todo_item=db.query(Todo).filter(Todo.id==todo_id).first()
    if not todo_item:
        raise HTTPException(status_code=404, detail="Todo not found")
    todo_item.title=updated_todo.title
    todo_item.completed=updated_todo.completed
    db.commit()
    return {"message":"Todo updated successfully"}



@app.delete("/todos/{todo_id}")
def delete_todo(todo_id:int, db=Depends(get_db)):    
    todo=db.query(Todo).filter(Todo.id==todo_id).first()
    if not todo:
        raise HTTPException(status_code=404, detail="Todo not found")
    db.delete(todo)
    db.commit()
    return {"message":"Todo deleted successfully"}  
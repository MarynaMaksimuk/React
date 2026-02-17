// import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Todo from "./Todo";

function AddNewTODO() {
  const loggedInUser = JSON.parse(sessionStorage.getItem("loggedinUser"));
  const loggedIn = loggedInUser.username;
  console.log("Logged in user:", loggedInUser.username);
  const [todo, setTodo] = useState("");
  const [todoDescription, setTodoDescription] = useState("");
  const [todos, setTodos] = useState(() => {return JSON.parse(localStorage.getItem(`${loggedIn}_todos`) || [])});
  const style = { width: "500px" };

  useEffect(() => {
  const savedTodos = JSON.parse(localStorage.getItem(`${loggedIn}_todos`)) || [];
  setTodos(savedTodos);
}, []);
  
  
  useEffect(() => {
    localStorage.setItem(`${loggedIn}_todos`, JSON.stringify(todos));
  }, [todos]);

  console.log("todos", todos);
 
  function handleAddTodo(e){
    e.preventDefault();
    if(! todo || ! todoDescription){
        return;
    }
     const newTodo = {
        id: todos.length+1,
        title: todo,
        description: todoDescription,
        completed: false
    };
    setTodos([...todos, newTodo]);
    // localStorage.setItem(`todos_${loggedInUser.username}`, JSON.stringify([...todos, newTodo]));
    setTodo("");
    setTodoDescription("");
  }
   

  return (
    <div>
    
    <div className="d-flex flex-column justify-content-center align-items-center mb-4">
      <div className="card shadow p-4" style={style}>
        <div className="mb-3">
          <h1 className="text-center mb-4">Add New TODO</h1>
          <div className="mb-3">
            <input
              id="new-task-title"
              className="form-control form-control-lg"
              type="text"
              placeholder="New task title"
              aria-label=".form-control-lg example"
              value={todo}
              onChange={(e) => {setTodo(e.target.value)}}
              
            />
          </div>
        </div>

        <div className="mb-3">
          <textarea
            id="description"
            className="form-control form-control-lg"
            type="text"
            placeholder="New task description"
            aria-label=".form-control-lg example"
            value={todoDescription}
            onChange={(e) => {setTodoDescription(e.target.value)}}
           
          />
        </div>
        <div className="d-grid">
          <button type="button" 
          className="btn btn-success"
          onClick={handleAddTodo}>
            Add new task
          </button>
        </div>
      </div>
    </div>
    {todos.length > 0 && <Todo todos={todos}/>}
    </div>
  );
  
}

export default AddNewTODO;


function Todo( {todos = []}) {
  // const loggedInUser = JSON.parse(sessionStorage.getItem("loggedinUser"));
  // console.log('loggedin user', loggedInUser.username)

  const style = { width: "500px" };
  // const todos = JSON.parse(localStorage.getItem(`${loggedInUser.username}_todos`)) || [];
  // console.log(`${loggedInUser}_todos`, todos);

   

  return (
    <>
    <h5 className="text-center mb-4">My TODO List</h5>
     <div className="d-flex flex-column justify-content-center align-items-center">
      
      {todos.length > 0 && todos.map((todo) => (
        <div className="justify-content-center mb-4">
        <div className="card shadow p-4" style={style}>
          <h5 className="card-title mb-3 form-control text-center" style={{backgroundColor: "lightgray"}}><b>Title:</b> {todo.title}</h5>
          <p className="card-text mb-3 form-control text-center"><b>Description:</b> {todo.description}</p>
          <div className="d-flex justify-content-center gap-3 " >
             <button type="button" 
             className="btn btn-success flex-fill">
            Edit
          </button>
          <button type="button" className="btn btn-danger flex-fill">
            Delete
          </button>
            </div>
        </div>
        </div>
      ))}
    </div>
    </>
   
    
   
  );
}

export default Todo;

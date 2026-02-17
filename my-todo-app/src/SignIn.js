import React from "react";
import { useNavigate } from "react-router-dom";

const style = {width: '500px'};

function SignIn() {
    const users = JSON.parse(localStorage.getItem("userCredentials")) || [];
    const user = users.map((user) => user.username);
    const [username, setUsername] = React.useState("");
    const [password, setPassword] = React.useState("");
    const navigate = useNavigate();
    function handleLogin(e) {
        e.preventDefault();
        const user = users.find((user) => user.username === username && user.password === password);
        sessionStorage.setItem("loggedinUser", JSON.stringify(user));
        if(user){
            navigate("/addNewTodo")
        }else{
            alert("Invalid username or password");
            setUsername("");
            setPassword("");
        }
    }

  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100">
      <div style={style}>
        <div className="mb-3">
            <label for="username" className="form-label">
              Username
            </label>
            <input
              id="username"
              className="form-control form-control-lg"
              type="text"
              placeholder="username"
              aria-label=".form-control-lg example"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
        </div>
        <div style={style}>
          <div className="mb-3">
            <label for="password" className="form-label">
              Password
            </label>
            <input
              id="password"
              className="form-control form-control-lg"
              type="password"
              placeholder="password"
              aria-label=".form-control-lg example"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </div>
        <div style={style}>
          <div className="col-auto">
            <button style={style}
            type="submit" 
            className="btn btn-primary mb-3"
            onClick={handleLogin}>
              Log in
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignIn;

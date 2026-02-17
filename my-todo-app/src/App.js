import logo from "./logo.svg";
import "./App.css";
import { useNavigate } from "react-router-dom";

function App() {
  const loggedInUser = JSON.parse(sessionStorage.getItem("loggedinUser"));
  const navigate = useNavigate();
  function handleLogout() {
    sessionStorage.removeItem("loggedinUser");
    navigate("/");
  }
  return (
    <div className="App">
      {loggedInUser && (
        <div className="text-end mb-4">
          <h6>Welcome, {loggedInUser.username}</h6>
          <button
            type="button"
            className="btn btn-secondary me-md-2"
            onClick={handleLogout}
          >
            Log Out
          </button>
        </div>
      )}
    </div>
  );
}

export default App;

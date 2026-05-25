import { useState } from "react";
import Signup from "./Signup";
import Login from "./Login";
import Dashboard from "./Dashboard";
import "./App.css";

function App() {

  const [page, setPage] = useState("signup");
  const [student, setStudent] = useState(null);

  return (
    <div>

      {page === "signup" && (
        <Signup
          setPage={setPage}
          setStudent={setStudent}
        />
      )}

      {page === "login" && (
        <Login
          setPage={setPage}
          student={student}
        />
      )}

      {page === "dashboard" && (
        <Dashboard
          student={student}
          setPage={setPage}
        />
      )}

    </div>
  );
}

export default App;
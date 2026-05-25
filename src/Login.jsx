import { useState } from "react";

function Login({ setPage, student }) {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {

    if (
      student &&
      email === student.email &&
      password === student.password
    ) {

      alert("Login Successful");

      setPage("dashboard");

    } else {

      alert("Invalid Email or Password");
    }
  };

  return (
    <div>

      <h1>Login Page</h1>

      <input
        type="email"
        placeholder="Enter Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Enter Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <br /><br />

      <button onClick={handleLogin}>
        Login
      </button>
      <p className="account-text">
        Already have an acount? <span>Login</span>
      </p>

    </div>
  );
}

export default Login;
import { useState } from "react";

function Signup({ setPage, setStudent }) {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = () => {

    const studentData = {
      name,
      email,
      password,
    };

    setStudent(studentData);

    alert("Signup Successful");

    setPage("dashboard");
  };

  return (
    <div>
      <h1>Signup Page</h1>

      <input
        type="text"
        placeholder="Enter Name"
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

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

      <button onClick={handleSignup}>
        Signup
      </button>
      <p>
        Already have an account?
        <span onClick={() => setPage("login")}>
          Login
        </span>
      </p>
    </div>
  );
}

export default Signup;
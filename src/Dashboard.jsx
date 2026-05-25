function Dashboard({ student, setPage }) {
  return (
    <div className="container">
      <h1 className="dash-title">Welcome to Dashboard</h1>

      <h2>Student Details</h2>

      <p>
        <strong>Name:</strong> {student?.name}
      </p>

      <p>
        <strong>Email:</strong> {student?.email}
      </p>

      <p>
        <strong>College:</strong> {student?.college}
      </p>

      <button onClick={() => setPage("login")}>
        Logout
      </button>
    </div>
  );
}

export default Dashboard;
import { useState } from "react";
import "./App.css";

const initialForm = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  dob: "",
  gender: "",
  program: "",
  year: "",
  notes: "",
};

function App() {
  const [form, setForm] = useState(initialForm);
  const [message, setMessage] = useState("");
  const [activePage, setActivePage] = useState("register");
  const [showStudents, setShowStudents] = useState(false);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadStudents = async () => {
    setLoading(true);
    try {
      const response = await fetch("http://localhost:8080/students");
      const data = await response.json();
      setStudents(data);
      setMessage("");
      setShowStudents(true);
    } catch (error) {
      console.error(error);
      setMessage("Error loading students from backend ❌");
      setStudents([]);
    } finally {  
      setLoading(false);
    }
  };

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8080/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.text();
      setMessage(data);
      setForm(initialForm);
      await loadStudents();
      setShowStudents(true);
    } catch (error) {
      console.error(error);
      setMessage("Error connecting to backend ❌");
    }
  };

  const renderRegister = () => (
    <form onSubmit={onSubmit}>
      <input name="firstName" placeholder="First Name" value={form.firstName} onChange={onChange} required />
      <input name="lastName" placeholder="Last Name" value={form.lastName} onChange={onChange} required />
      <input name="email" placeholder="Email" value={form.email} onChange={onChange} required />
      <input name="phone" placeholder="Phone" value={form.phone} onChange={onChange} required />
      <input type="date" name="dob" value={form.dob} onChange={onChange} required />

      <select name="gender" value={form.gender} onChange={onChange}>
        <option value="">Select Gender</option>
        <option value="male">Male</option>
        <option value="female">Female</option>
      </select>

      <select name="program" value={form.program} onChange={onChange} required>
        <option value="">Select Course</option>
        <option value="computer-science">Computer Science</option>
        <option value="information Technology">Information Technology</option>
        <option value="business">Business Administration</option>
        <option value="engineering">Engineering</option>
        <option value="design">Design</option>
      </select>

      <select name="year" value={form.year} onChange={onChange} required>
        <option value="">Select Year</option>
        <option value="1st-year">1st Year</option>
        <option value="2nd-year">2nd Year</option>
        <option value="3rd-year">3rd Year</option>
        <option value="4th-year">4th Year</option>
        <option value="5th-year">5th Year</option>
      </select>

      <textarea name="notes" placeholder="Address" value={form.notes} onChange={onChange} />

      <button type="submit">Register</button>

      <div className="menu">
        <button type="button" onClick={() => {
          setActivePage("register");
          setShowStudents(false);
        }}>
          New Registration
        </button>
        <button type="button" onClick={async () => {
          await loadStudents();
          setActivePage("details");
        }}>
          Student Details
        </button>
      </div>
    </form>
  );

  const renderStudents = () => (
    <div>
      <h2>Student Details</h2>
      {loading ? (
        <p>Loading…</p>
      ) : students.length === 0 ? (
        <p>No students found yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>DOB</th>
              <th>Program</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.firstName} {student.lastName}</td>
                <td>{student.email}</td>
                <td>{student.phone}</td>
                <td>{student.dob}</td>
                <td>{student.program}</td>
                <td>{student.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );

  return (
    <div className="container">
      <div className="header">
        <h1>Student Registration</h1>
      </div>

      {activePage === "register" && (
        <div className="panel register-panel">
          <h2>Register Student</h2>
          {renderRegister()}
        </div>
      )}

      {activePage === "details" && (
        <div className="panel students-panel">
          <div className="panel-header">
            <h2>Students in Database</h2>
            <button type="button" className="refresh" onClick={loadStudents}>
              Refresh
            </button>
            <button type="button" className="back" onClick={() => setActivePage("register")}>Back to Registration</button>
          </div>
          {renderStudents()}
        </div>
      )}

      {message && <p className="message">{message}</p>}
    </div>
  );
}

export default App;
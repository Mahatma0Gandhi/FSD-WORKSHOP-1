import { useEffect, useState } from "react";
import { addStudent, deleteStudent, getStudents } from "./services/studentService.js";

const initialForm = { rollNo: "", name: "", age: "", branch: "" };

export default function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  async function loadStudents() {
    try {
      const data = await getStudents();
      setStudents(data);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    loadStudents();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("");
    setError("");
    try {
      await addStudent({
        ...form,
        age: Number(form.age),
      });
      setForm(initialForm);
      setStatus("Student added");
      await loadStudents();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    setStatus("");
    setError("");
    try {
      await deleteStudent(id);
      setStatus("Student deleted");
      await loadStudents();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="container">
      <h1>Student Management System</h1>

      <form className="student-form" onSubmit={handleSubmit}>
        <input
          placeholder="Roll No"
          value={form.rollNo}
          onChange={(e) => setForm({ ...form, rollNo: e.target.value })}
          required
        />
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          type="number"
          placeholder="Age"
          min="1"
          value={form.age}
          onChange={(e) => setForm({ ...form, age: e.target.value })}
          required
        />
        <input
          placeholder="Branch"
          value={form.branch}
          onChange={(e) => setForm({ ...form, branch: e.target.value })}
          required
        />
        <button type="submit">Add Student</button>
      </form>

      {status && <p className="status">{status}</p>}
      {error && <p className="error">{error}</p>}

      <h2>Students</h2>
      {students.length === 0 ? (
        <p>No students found.</p>
      ) : (
        <ul className="student-list">
          {students.map((s) => (
            <li key={s._id}>
              <span>
                {s.rollNo} — {s.name} — {s.age} — {s.branch}
              </span>
              <button className="delete" onClick={() => handleDelete(s._id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

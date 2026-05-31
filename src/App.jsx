import React, { useState, useEffect } from "react";

/* ---------------- LOCAL STORAGE KEYS ---------------- */

const STUDENTS_KEY = "students";
const SESSION_KEY = "student_session";

/* ---------------- LOCAL STORAGE FUNCTIONS ---------------- */

function getStudents() {
  return JSON.parse(localStorage.getItem(STUDENTS_KEY)) || [];
}

function saveStudents(students) {
  localStorage.setItem(STUDENTS_KEY, JSON.stringify(students));
}

function saveSession(student) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(student));
}

function getSession() {
  return JSON.parse(localStorage.getItem(SESSION_KEY));
}

function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

/* ================= SIGNUP PAGE ================= */

function Signup({ setPage }) {
  const [form, setForm] = useState({
    name: "",
    roll: "",
    course: "",
    email: "",
    password: "",
  });

  /* INPUT EVENTS */

  function handleChange(event) {
    const { name, value } = event.target;

    setForm({
      ...form,
      [name]: value,
    });
  }

  /* FORM HANDLING */

  function handleSubmit(event) {
    event.preventDefault();

    const students = getStudents();

    const studentExists = students.find(
      (student) => student.email === form.email
    );

    if (studentExists) {
      alert("Student already registered");
      return;
    }

    const newStudent = {
      id: Date.now(),
      name: form.name,
      roll: form.roll,
      course: form.course,
      email: form.email,
      password: form.password,
    };

    saveStudents([...students, newStudent]);

    alert("Student Portal Signup Successful 🌊");

    setForm({
      name: "",
      roll: "",
      course: "",
      email: "",
      password: "",
    });

    setPage("login");
  }

  return (
    <div className="container">
      <div className="box">
        <h1>🌊 Student Portal</h1>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Enter Student Name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="roll"
            placeholder="Enter Roll Number"
            value={form.roll}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="course"
            placeholder="Enter Course"
            value={form.course}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={form.password}
            onChange={handleChange}
            required
          />

          <button type="submit">Signup</button>
        </form>

        <p>
          Already have account?{" "}
          <span onClick={() => setPage("login")}>Login</span>
        </p>
      </div>
    </div>
  );
}

/* ================= LOGIN PAGE ================= */

function Login({ setPage, setStudent }) {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  /* INPUT EVENTS */

  function handleChange(event) {
    const { name, value } = event.target;

    setForm({
      ...form,
      [name]: value,
    });
  }

  /* FORM HANDLING */

  function handleSubmit(event) {
    event.preventDefault();

    const students = getStudents();

    const foundStudent = students.find(
      (student) =>
        student.email === form.email &&
        student.password === form.password
    );

    if (!foundStudent) {
      alert("Invalid Email or Password");
      return;
    }

    saveSession(foundStudent);

    setStudent(foundStudent);

    alert("Welcome Back To Student Portal 🌊");

    setForm({
      email: "",
      password: "",
    });

    setPage("dashboard");
  }

  return (
    <div className="container">
      <div className="box">
        <h1>🌊 Student Portal Login</h1>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={form.password}
            onChange={handleChange}
            required
          />

          <button type="submit">Login</button>
        </form>

        <p>
          Don't have account?{" "}
          <span onClick={() => setPage("signup")}>Signup</span>
        </p>
      </div>
    </div>
  );
}

/* ================= DASHBOARD ================= */

function Dashboard({ student, logout }) {
  return (
    <div className="container">
      <div className="box dashboard-box">
        <h1>🌊 Student Dashboard</h1>

        <h2>Welcome {student.name}</h2>

        <p>
          <strong>Roll No:</strong> {student.roll}
        </p>

        <p>
          <strong>Course:</strong> {student.course}
        </p>

        <p>
          <strong>Email:</strong> {student.email}
        </p>

        <button onClick={logout}>Logout</button>
      </div>
    </div>
  );
}

/* ================= MAIN APP ================= */

export default function App() {
  const [page, setPage] = useState("signup");

  const [student, setStudent] = useState(null);

  /* AUTO LOGIN */

  useEffect(() => {
    const session = getSession();

    if (session) {
      setStudent(session);
      setPage("dashboard");
    }
  }, []);

  /* LOGOUT */

  function logout() {
    clearSession();

    setStudent(null);

    setPage("login");
  }

  /* CSS */

  useEffect(() => {
    const style = document.createElement("style");

    style.innerHTML = `

      *{
        box-sizing:border-box;
      }

      body{
        margin:0;
        font-family:Arial;
        overflow:hidden;

        background:
        linear-gradient(
        135deg,
        #021b33,
        #004e92,
        #0093E9,
        #00c6ff
        );

        background-size:400% 400%;

        animation:oceanMove 10s ease infinite;
      }

      @keyframes oceanMove{

        0%{
          background-position:0% 50%;
        }

        50%{
          background-position:100% 50%;
        }

        100%{
          background-position:0% 50%;
        }
      }

      .container{
        display:flex;
        justify-content:center;
        align-items:center;
        min-height:100vh;
        padding:20px;
      }

      .box{
        width:370px;

        padding:30px;

        border-radius:25px;

        background:rgba(255,255,255,0.15);

        backdrop-filter:blur(12px);

        border:1px solid rgba(255,255,255,0.2);

        box-shadow:
        0 8px 32px rgba(0,0,0,0.3);

        text-align:center;

        animation:floatCard 3s ease-in-out infinite;
      }

      @keyframes floatCard{

        0%{
          transform:translateY(0px);
        }

        50%{
          transform:translateY(-8px);
        }

        100%{
          transform:translateY(0px);
        }
      }

      h1{
        color:white;
        margin-bottom:25px;
        letter-spacing:1px;
      }

      h2{
        color:#dff6ff;
      }

      p{
        color:white;
        font-size:16px;
      }

      input{
        width:100%;

        padding:13px;

        margin-top:14px;

        border:none;

        border-radius:12px;

        outline:none;

        background:rgba(255,255,255,0.2);

        color:white;

        font-size:15px;

        transition:0.3s;
      }

      input::placeholder{
        color:#d8f3ff;
      }

      input:focus{

        transform:scale(1.03);

        background:rgba(255,255,255,0.3);

        box-shadow:0 0 12px #8be9fd;
      }

      button{
        width:100%;

        padding:13px;

        margin-top:20px;

        border:none;

        border-radius:12px;

        background:
        linear-gradient(
        to right,
        #00c6ff,
        #0072ff
        );

        color:white;

        font-size:16px;

        font-weight:bold;

        cursor:pointer;

        transition:0.4s;
      }

      button:hover{

        transform:translateY(-3px);

        box-shadow:
        0 0 18px #7ad7ff;
      }

      span{
        color:#c7f5ff;

        font-weight:bold;

        cursor:pointer;

        transition:0.3s;
      }

      span:hover{
        color:white;
        text-shadow:0 0 10px white;
      }

      .dashboard-box p{
        margin-top:15px;
      }

    `;

    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  /* PAGE ROUTING */

  if (page === "signup") {
    return <Signup setPage={setPage} />;
  }

  if (page === "login") {
    return (
      <Login
        setPage={setPage}
        setStudent={setStudent}
      />
    );
  }

  return (
    <Dashboard
      student={student}
      logout={logout}
    />
  );
}
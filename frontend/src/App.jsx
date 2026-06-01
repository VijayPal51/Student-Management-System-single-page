
import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {

  const [students, setStudents] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    course: "",
    age: "",
    result: "",
    feeStatus: "Pending"
  });


  useEffect(() => {
    fetchStudents();
  }, []);


  const fetchStudents = async () => {

    try {

      const response = await axios.get(
        "http://localhost:5000/students"
      );

      setStudents(response.data);

    } catch (error) {
      console.log(error);
    }
  };


  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };


  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await axios.post(
        "http://localhost:5000/students",
        formData
      );

      fetchStudents();

      setFormData({
        name: "",
        email: "",
        course: "",
        age: "",
        result: "",
        feeStatus: "Pending"
      });

    } catch (error) {
      console.log(error);
    }
  };


  const deleteStudent = async (id) => {

    try {

      await axios.delete(
        `http://localhost:5000/students/${id}`
      );

      fetchStudents();

    } catch (error) {
      console.log(error);
    }
  };


  return (

    <div className="container">

      <div className="header">
        <h1>Student Management System</h1>
        <p>Manage students, results and fee records</p>
      </div>


      <div className="form-card">

        <h2>Add New Student</h2>

        <form onSubmit={handleSubmit}>

          <div className="input-group">
            <input
              type="text"
              name="name"
              placeholder="Enter Student Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Enter Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>


          <div className="input-group">
            <input
              type="text"
              name="course"
              placeholder="Enter Course"
              value={formData.course}
              onChange={handleChange}
              required
            />

            <input
              type="number"
              name="age"
              placeholder="Enter Age"
              value={formData.age}
              onChange={handleChange}
              required
            />
          </div>


          <div className="input-group">
            <input
              type="text"
              name="result"
              placeholder="Enter Result"
              value={formData.result}
              onChange={handleChange}
            />

            <select
              name="feeStatus"
              value={formData.feeStatus}
              onChange={handleChange}
            >
              <option value="Paid">Paid</option>
              <option value="Pending">Pending</option>
            </select>
          </div>


          <button type="submit" className="add-btn">
            Add Student
          </button>

        </form>

      </div>


      <div className="student-grid">

        {
          students.map((student) => (

            <div className="student-card" key={student._id}>

              <div className="student-top">
                <div className="avatar">
                  {student.name?.charAt(0)}
                </div>

                <div>
                  <h3>{student.name}</h3>
                  <p>{student.email}</p>
                </div>
              </div>


              <div className="student-info">
                <p>
                  <span>Course:</span>
                  {student.course}
                </p>

                <p>
                  <span>Age:</span>
                  {student.age}
                </p>

                <p>
                  <span>Result:</span>
                  {student.result || "N/A"}
                </p>

                <p>
                  <span>Fee Status:</span>
                  <span
                    className={
                      student.feeStatus === "Paid"
                        ? "paid"
                        : "pending"
                    }
                  >
                    {student.feeStatus}
                  </span>
                </p>
              </div>


              <button
                className="delete-btn"
                onClick={() => deleteStudent(student._id)}
              >
                Delete
              </button>

            </div>

          ))
        }

      </div>

    </div>
  );
}

export default App;
import { useEffect, useState } from "react";
import "./App.css";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const EMPTY_FORM = {
  name: "",
  rollno: "",
  course: "",
};

export default function App() {
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [notification, setNotification] = useState(null);

  // Fetch all students from the Express + MongoDB backend
  async function fetchStudents() {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/students`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch students.");
      }

      setStudents(Array.isArray(data) ? data : []);
    } catch (error) {
      setNotification({
        type: "error",
        text: error.message || "Unable to connect to the backend server.",
      });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchStudents();
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function resetForm() {
    setFormData(EMPTY_FORM);
    setEditingId(null);
  }

  // Handle Add (POST) or Update (PUT) student submission
  async function handleSubmit(event) {
    event.preventDefault();
    setNotification(null);

    const trimmedData = {
      name: formData.name.trim(),
      rollno: formData.rollno.trim(),
      course: formData.course.trim(),
    };

    if (!trimmedData.name || !trimmedData.rollno || !trimmedData.course) {
      setNotification({
        type: "error",
        text: "Please fill in Student Name, Roll Number, and Course.",
      });
      return;
    }

    setSubmitting(true);
    try {
      const isEditing = Boolean(editingId);
      const url = isEditing
        ? `${API_BASE_URL}/students/${editingId}`
        : `${API_BASE_URL}/students`;
      const method = isEditing ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(trimmedData),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Could not save student record.");
      }

      setNotification({
        type: "success",
        text: isEditing
          ? "Student record updated successfully."
          : "Student registered successfully.",
      });

      resetForm();
      await fetchStudents();
    } catch (error) {
      setNotification({
        type: "error",
        text: error.message || "Something went wrong while saving.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  // Populate the form when Edit is clicked
  function handleEdit(student) {
    setNotification(null);
    setEditingId(student._id);
    setFormData({
      name: student.name || "",
      rollno: student.rollno || "",
      course: student.course || "",
    });
  }

  // Confirm and delete a student record
  async function handleDelete(student) {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${student.name} (Roll No: ${student.rollno})?`
    );
    if (!confirmed) {
      return;
    }

    setNotification(null);
    setDeletingId(student._id);
    try {
      const response = await fetch(`${API_BASE_URL}/students/${student._id}`, {
        method: "DELETE",
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Failed to delete student.");
      }

      setStudents((prev) => prev.filter((item) => item._id !== student._id));

      // Clear edit mode if the deleted student was currently loaded in the form
      if (editingId === student._id) {
        resetForm();
      }

      setNotification({
        type: "success",
        text: "Student deleted successfully.",
      });
    } catch (error) {
      setNotification({
        type: "error",
        text: error.message || "Unable to delete student.",
      });
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="app-shell">
      {/* Header */}
      <header className="navbar">
        <div className="navbar-inner">
          <div className="brand">
            <div className="brand-badge" aria-hidden="true">
              SM
            </div>
            <div>
              <h1 className="brand-title">Student Management System</h1>
              <p className="brand-subtitle">
                FSD Classwork · React, Express &amp; MongoDB
              </p>
            </div>
          </div>

          <div className="header-stats">
            <span className="count-pill">
              Total Students: {students.length}
            </span>
          </div>
        </div>
      </header>

      <main className="main-content">
        {/* Success / Error Notification */}
        {notification && (
          <div
            role="alert"
            className={`alert ${
              notification.type === "success" ? "alert-success" : "alert-error"
            }`}
          >
            <span>{notification.text}</span>
            <button
              type="button"
              className="alert-close"
              aria-label="Dismiss notification"
              onClick={() => setNotification(null)}
            >
              ×
            </button>
          </div>
        )}

        <div className="dashboard-grid">
          {/* Student Registration / Edit Form Card */}
          <section className="card" aria-labelledby="form-heading">
            <div className="card-header">
              <div>
                <h2 id="form-heading" className="card-title">
                  {editingId ? "Edit Student" : "Student Registration"}
                </h2>
                <p className="card-description">
                  {editingId
                    ? "Update the selected student's details below."
                    : "Enter student details to save to MongoDB."}
                </p>
              </div>
            </div>

            <div className="card-body">
              <form className="student-form" onSubmit={handleSubmit} noValidate>
                <div className="form-group">
                  <label htmlFor="name" className="form-label">
                    Student Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    className="form-input"
                    placeholder="e.g. Aarav Sharma"
                    value={formData.name}
                    onChange={handleChange}
                    disabled={submitting}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="rollno" className="form-label">
                    Roll Number
                  </label>
                  <input
                    id="rollno"
                    name="rollno"
                    type="text"
                    className="form-input"
                    placeholder="e.g. 23CSE101"
                    value={formData.rollno}
                    onChange={handleChange}
                    disabled={submitting}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="course" className="form-label">
                    Course
                  </label>
                  <input
                    id="course"
                    name="course"
                    type="text"
                    className="form-input"
                    placeholder="e.g. B.Tech CSE"
                    value={formData.course}
                    onChange={handleChange}
                    disabled={submitting}
                    required
                  />
                </div>

                <div className="form-actions">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={submitting}
                  >
                    {submitting
                      ? editingId
                        ? "Updating..."
                        : "Submitting..."
                      : editingId
                      ? "Update Student"
                      : "Submit"}
                  </button>

                  {editingId && (
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={resetForm}
                      disabled={submitting}
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>
          </section>

          {/* Student Records Table Card */}
          <section className="card" aria-labelledby="records-heading">
            <div className="card-header">
              <div>
                <h2 id="records-heading" className="card-title">
                  Student Records
                </h2>
                <p className="card-description">
                  Live records stored in MongoDB (college.students)
                </p>
              </div>

              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={fetchStudents}
                disabled={loading}
              >
                {loading ? "Refreshing..." : "Refresh"}
              </button>
            </div>

            {loading ? (
              <div className="state-box" role="status">
                <div className="spinner" aria-hidden="true"></div>
                <p className="empty-subtitle">Loading student records...</p>
              </div>
            ) : students.length === 0 ? (
              <div className="state-box">
                <p className="empty-title">No students registered yet</p>
                <p className="empty-subtitle">
                  Add a student using the registration form to see records here.
                </p>
              </div>
            ) : (
              <div className="table-wrapper">
                <table className="student-table">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Student Name</th>
                      <th>Roll Number</th>
                      <th>Course</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {students.map((student, index) => (
                      <tr
                        key={student._id}
                        className={
                          editingId === student._id ? "row-editing" : ""
                        }
                      >
                        <td>{index + 1}</td>
                        <td>{student.name}</td>
                        <td>
                          <span className="roll-badge">{student.rollno}</span>
                        </td>
                        <td>
                          <span className="course-badge">{student.course}</span>
                        </td>
                        <td>
                          <div className="action-group">
                            <button
                              type="button"
                              className="btn btn-edit btn-sm"
                              onClick={() => handleEdit(student)}
                              disabled={deletingId === student._id}
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              className="btn btn-delete btn-sm"
                              onClick={() => handleDelete(student)}
                              disabled={deletingId === student._id}
                            >
                              {deletingId === student._id
                                ? "Deleting..."
                                : "Delete"}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}

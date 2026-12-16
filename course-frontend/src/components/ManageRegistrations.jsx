
import { useEffect, useState } from 'react'
import '../styles/ManageRegistrations.css'

const API = 'http://localhost:8080/Register'

function ManageRegistrations() {

  const [students, setStudents] = useState([])
  const [editStudent, setEditStudent] = useState(null)

  const [name, setName] = useState('')
  const [emailId, setEmailId] = useState('')
  const [courseName, setCourseName] = useState('')

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const token = sessionStorage.getItem('adminToken')

  const loadStudents = async () => {
    try {
      setError('')

      const response = await fetch(API, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      if (response.status === 401 || response.status === 403) {
        throw new Error('Admin session expired or access denied.')
      }

      if (!response.ok) {
        throw new Error('Unable to load student registrations.')
      }

      const data = await response.json()
      setStudents(data)

    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!token) {
      setError('Please login as admin.')
      setLoading(false)
      return
    }

    loadStudents()
  }, [])

  const handleEdit = (student) => {
    setEditStudent(student)
    setName(student.name)
    setEmailId(student.emailId)
    setCourseName(student.courseName)
    setMessage('')
    setError('')
  }

  const cancelEdit = () => {
    setEditStudent(null)
    setName('')
    setEmailId('')
    setCourseName('')
  }

  const handleUpdate = async (event) => {
    event.preventDefault()

    if (!editStudent) return

    setSaving(true)
    setMessage('')
    setError('')

    const formData = new URLSearchParams()
    formData.append('name', name)
    formData.append('emailId', emailId)
    formData.append('courseName', courseName)

    try {
      const response = await fetch(`${API}/${editStudent.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          Authorization: `Bearer ${token}`
        },
        body: formData
      })

      if (response.status === 401 || response.status === 403) {
        throw new Error('Session expired or access denied.')
      }

      if (!response.ok) {
        throw new Error('Unable to update registration.')
      }

      setMessage('Student registration updated successfully!')
      cancelEdit()
      await loadStudents()

    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this student registration?'
    )

    if (!confirmed) return

    setMessage('')
    setError('')

    try {
      const response = await fetch(`${API}/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      if (response.status === 401 || response.status === 403) {
        throw new Error('Session expired or access denied.')
      }

      if (!response.ok) {
        throw new Error('Unable to delete registration.')
      }

      setMessage('Registration deleted successfully!')
      await loadStudents()

      if (editStudent?.id === id) {
        cancelEdit()
      }

    } catch (err) {
      setError(err.message)
    }
  }

  if (loading) {
    return <p className="registration-loading">Loading registrations...</p>
  }

  return (
    <section className="manage-registrations" id="registrations">

      <div className="registration-heading">
        <div>
          <span>STUDENT ADMINISTRATION</span>
          <h2>Manage Registrations</h2>
          <p>View and manage student course registrations.</p>
        </div>

        <strong>{students.length} Students</strong>
      </div>

      {message && (
        <p className="registration-success">{message}</p>
      )}

      {error && (
        <p className="registration-error">{error}</p>
      )}

      {editStudent && (
        <div className="registration-edit-card">
          <h3>Edit Student Registration</h3>

          <form onSubmit={handleUpdate}>

            <div className="registration-field">
              <label>Student Name</label>
              <input
                value={name}
                onChange={e => setName(e.target.value)}
                required
              />
            </div>

            <div className="registration-field">
              <label>Email Address</label>
              <input
                type="email"
                value={emailId}
                onChange={e => setEmailId(e.target.value)}
                required
              />
            </div>

            <div className="registration-field">
              <label>Course Name</label>
              <input
                value={courseName}
                onChange={e => setCourseName(e.target.value)}
                required
              />
            </div>

            <div className="registration-form-actions">
              <button type="submit" disabled={saving}>
                {saving ? 'Updating...' : 'Update Registration'}
              </button>

              <button
                type="button"
                className="registration-cancel"
                onClick={cancelEdit}
              >
                Cancel
              </button>
            </div>

          </form>
        </div>
      )}

      <div className="registration-table-card">

        <div className="registration-table-heading">
          <h3>All Student Registrations</h3>

          <button onClick={loadStudents}>
            ↻ Refresh
          </button>
        </div>

        <div className="registration-table-wrapper">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Student Name</th>
                <th>Email</th>
                <th>Course</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {students.length === 0 ? (
                <tr>
                  <td colSpan="5">No student registrations found.</td>
                </tr>
              ) : (
                students.map(student => (
                  <tr key={student.id}>
                    <td>{student.id}</td>
                    <td>{student.name}</td>
                    <td>{student.emailId}</td>
                    <td>{student.courseName}</td>

                    <td>
                      <div className="registration-action-buttons">
                        <button
                          onClick={() => handleEdit(student)}
                        >
                          Edit
                        </button>

                        <button
                          className="registration-delete"
                          onClick={() => handleDelete(student.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

      </div>
    </section>
  )
}

export default ManageRegistrations

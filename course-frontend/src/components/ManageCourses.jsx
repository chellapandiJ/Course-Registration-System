
import { useEffect, useState } from 'react'
import '../styles/ManageCourses.css'

const API = 'http://localhost:8080/Courses'

function ManageCourses() {
  const [courses, setCourses] = useState([])
  const [courseId, setCourseId] = useState('')
  const [courseName, setCourseName] = useState('')
  const [trainer, setTrainer] = useState('')
  const [week, setWeek] = useState('')
  const [editId, setEditId] = useState(null)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const getToken = () => sessionStorage.getItem('adminToken')

  const loadCourses = async () => {
    try {
      const response = await fetch(API)

      if (!response.ok) {
        throw new Error('Unable to load courses')
      }

      const data = await response.json()
      setCourses(data)
    } catch (err) {
      setError(err.message)
    }
  }

  useEffect(() => {
    loadCourses()
  }, [])

  const resetForm = () => {
    setCourseId('')
    setCourseName('')
    setTrainer('')
    setWeek('')
    setEditId(null)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setLoading(true)
    setMessage('')
    setError('')

    const token = getToken()

    if (!token) {
      setError('Admin session expired. Please login again.')
      setLoading(false)
      return
    }

    const formData = new URLSearchParams()

    formData.append('name', courseName)
    formData.append('trainer', trainer)
    formData.append('week', week)

    let url = API

    if (editId) {
      url = `${API}/${editId}`
    } else {
      formData.append('cId', courseId)
    }

    try {
      const response = await fetch(url, {
        method: editId ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          Authorization: `Bearer ${token}`
        },
        body: formData
      })

      if (response.status === 401 || response.status === 403) {
        throw new Error('Session expired or access denied. Please login again.')
      }

      if (!response.ok) {
        throw new Error('Course operation failed. Check the entered details.')
      }

      setMessage(editId ? 'Course updated successfully!' : 'Course added successfully!')
      resetForm()
      await loadCourses()

    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = (course) => {
    setEditId(course.courseId)
    setCourseId(course.courseId)
    setCourseName(course.courseName)
    setTrainer(course.trainer)
    setWeek(course.durationInWeek)
    setMessage('')
    setError('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDelete = async (id) => {
    const confirmed = window.confirm('Are you sure you want to delete this course?')

    if (!confirmed) return

    const token = getToken()

    try {
      setError('')
      setMessage('')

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
        throw new Error('Unable to delete course.')
      }

      setMessage('Course deleted successfully!')
      await loadCourses()

      if (editId === id) resetForm()

    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <section className="manage-courses">

      <div className="manage-heading">
        <div>
          <span>COURSE ADMINISTRATION</span>
          <h2>Manage Courses</h2>
          <p>Add new courses and maintain existing courses.</p>
        </div>
        <strong>{courses.length} Courses</strong>
      </div>

      <div className="course-form-card">
        <h3>{editId ? 'Edit Course' : 'Add New Course'}</h3>

        <form onSubmit={handleSubmit}>

          {!editId && (
            <div className="manage-field">
              <label>Course ID</label>
              <input
                value={courseId}
                onChange={e => setCourseId(e.target.value)}
                placeholder="Example: c1"
                required
              />
            </div>
          )}

          <div className="manage-field">
            <label>Course Name</label>
            <input
              value={courseName}
              onChange={e => setCourseName(e.target.value)}
              placeholder="Enter course name"
              required
            />
          </div>

          <div className="manage-field">
            <label>Trainer Name</label>
            <input
              value={trainer}
              onChange={e => setTrainer(e.target.value)}
              placeholder="Enter trainer name"
              required
            />
          </div>

          <div className="manage-field">
            <label>Duration (Weeks)</label>
            <input
              type="number"
              min="1"
              value={week}
              onChange={e => setWeek(e.target.value)}
              placeholder="Enter duration"
              required
            />
          </div>

          {message && <p className="manage-success">{message}</p>}
          {error && <p className="manage-error">{error}</p>}

          <div className="manage-actions">
            <button type="submit" disabled={loading}>
              {loading ? 'Please wait...' : editId ? 'Update Course' : 'Add Course'}
            </button>

            {editId && (
              <button type="button" className="cancel-btn" onClick={resetForm}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="course-list-card">
        <h3>All Courses</h3>

        <div className="manage-table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Course ID</th>
                <th>Course Name</th>
                <th>Trainer</th>
                <th>Duration</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {courses.length === 0 ? (
                <tr>
                  <td colSpan="5">No courses available.</td>
                </tr>
              ) : (
                courses.map(course => (
                  <tr key={course.courseId}>
                    <td>{course.courseId}</td>
                    <td>{course.courseName}</td>
                    <td>{course.trainer}</td>
                    <td>{course.durationInWeek} Weeks</td>
                    <td>
                      <div className="course-action-buttons">
                        <button onClick={() => handleEdit(course)}>
                          Edit
                        </button>
                        <button
                          className="delete-course-btn"
                          onClick={() => handleDelete(course.courseId)}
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

export default ManageCourses

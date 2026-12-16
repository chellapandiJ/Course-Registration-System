
import { useEffect, useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'

import Navbar from '../components/Navbar'
import '../styles/Register.css'

function Register() {

  const [searchParams] = useSearchParams()

  const [courses, setCourses] = useState([])
  const [name, setName] = useState('')
  const [emailId, setEmailId] = useState('')
  const [courseName, setCourseName] = useState(
    searchParams.get('course') || ''
  )

  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  // Load courses from Spring Boot
  useEffect(() => {
    fetch('http://localhost:8080/Courses')
      .then(response => {
        if (!response.ok) {
          throw new Error('Unable to load courses')
        }
        return response.json()
      })
      .then(data => setCourses(data))
      .catch(err => setError(err.message))
  }, [])

  // Student Registration
  const handleRegister = async (event) => {
    event.preventDefault()

    setLoading(true)
    setMessage('')
    setError('')

    const formData = new URLSearchParams()
    formData.append('name', name)
    formData.append('emailId', emailId)
    formData.append('courseName', courseName)

    try {
      const response = await fetch('http://localhost:8080/Register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: formData
      })

      if (!response.ok) {
        throw new Error('Registration failed. Please try again.')
      }

      setMessage('Registration successful! Welcome to CourseHub.')

      setName('')
      setEmailId('')
      setCourseName('')

    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="register-page">

      <Navbar />

      <section className="register-section">

        <div className="register-info">
          <span className="register-tag">START YOUR JOURNEY</span>

          <h1>
            Take the First Step
            <span> Towards Your Future.</span>
          </h1>

          <p>
            Register for your preferred course and start
            building the skills that matter for your career.
          </p>

          <div className="register-benefits">
            <p>✓ Industry-focused courses</p>
            <p>✓ Expert trainer guidance</p>
            <p>✓ Simple registration process</p>
          </div>

          <div className="register-decoration">🎓</div>
        </div>

        <div className="register-form-card">

          <div className="form-heading">
            <span>STUDENT ENROLLMENT</span>
            <h2>Create Your Registration</h2>
            <p>Enter your details to register for a course.</p>
          </div>

          <form onSubmit={handleRegister}>

            <div className="form-group">
              <label>Full Name</label>

              <input
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={e => setName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Email Address</label>

              <input
                type="email"
                placeholder="Enter your email address"
                value={emailId}
                onChange={e => setEmailId(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Select Course</label>

              <select
                value={courseName}
                onChange={e => setCourseName(e.target.value)}
                required
              >
                <option value="">Choose your course</option>

                {courses.map(course => (
                  <option
                    key={course.courseId}
                    value={course.courseName}
                  >
                    {course.courseName}
                  </option>
                ))}
              </select>
            </div>

            {message && (
              <p className="success-message">{message}</p>
            )}

            {error && (
              <p className="error-message">{error}</p>
            )}

            <button
              type="submit"
              className="submit-register"
              disabled={loading}
            >
              {loading ? 'Registering...' : 'Complete Registration →'}
            </button>

          </form>

          <p className="form-footer">
            Already registered? You can contact the course administrator.
          </p>

        </div>

      </section>

      <footer className="register-footer">
        © 2026 CourseHub. All Rights Reserved.
      </footer>

    </div>
  )
}

export default Register

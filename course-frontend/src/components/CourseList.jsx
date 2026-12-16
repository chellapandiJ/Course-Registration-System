
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import '../styles/CourseList.css'

function CourseList() {

  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {

    fetch('http://localhost:8080/Courses')
      .then(response => {
        if (!response.ok) {
          throw new Error('Unable to load courses')
        }
        return response.json()
      })
      .then(data => {
        setCourses(data)
      })
      .catch(error => {
        console.log(error)
        setError('Unable to load courses. Please try again.')
      })
      .finally(() => {
        setLoading(false)
      })

  }, [])

  if (loading) {
    return <p className="course-message">Loading courses...</p>
  }

  if (error) {
    return <p className="course-message error">{error}</p>
  }

  return (
    <div className="course-grid">

      {courses.length === 0 ? (
        <p>No courses available.</p>
      ) : (

        courses.map(course => (

          <div className="course-card" key={course.courseId}>

            <div className="course-card-top">
              <div className="course-icon">💻</div>
              <span className="course-label">POPULAR</span>
            </div>

            <h3>{course.courseName}</h3>

            <p>👨‍🏫 Trainer: {course.trainer}</p>

            <p>🕒 Duration: {course.durationInWeek} Weeks</p>

            <Link
              to={`/register?course=${encodeURIComponent(course.courseName)}`}
              className="course-btn"
            >
              Register Now <span>→</span>
            </Link>

          </div>

        ))

      )}

    </div>
  )
}

export default CourseList

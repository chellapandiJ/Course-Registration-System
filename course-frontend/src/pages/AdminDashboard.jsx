
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import '../styles/AdminDashboard.css'

import ManageCourses from '../components/ManageCourses'
import ManageRegistrations from '../components/ManageRegistrations'

function AdminDashboard() {

  const navigate = useNavigate()

  const [activeTab, setActiveTab] = useState('dashboard')

  const [courses, setCourses] = useState([])
  const [registrations, setRegistrations] = useState([])

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {

    const token = sessionStorage.getItem('adminToken')

    if (!token) {
      navigate('/admin-login', { replace: true })
      return
    }

    const fetchDashboardData = async () => {

      try {

        const headers = {
          Authorization: `Bearer ${token}`
        }

        const [courseResponse, registerResponse] =
          await Promise.all([
            fetch('http://localhost:8080/Courses', { headers }),
            fetch('http://localhost:8080/Register', { headers })
          ])

        if (
          courseResponse.status === 401 ||
          courseResponse.status === 403 ||
          registerResponse.status === 401 ||
          registerResponse.status === 403
        ) {
          sessionStorage.removeItem('adminToken')
          navigate('/admin-login', { replace: true })
          return
        }

        if (!courseResponse.ok || !registerResponse.ok) {
          throw new Error('Unable to load dashboard data')
        }

        const courseData = await courseResponse.json()
        const registerData = await registerResponse.json()

        setCourses(courseData)
        setRegistrations(registerData)

      } catch (err) {

        setError(err.message)

      } finally {

        setLoading(false)

      }
    }

    fetchDashboardData()

  }, [navigate])

  const handleLogout = () => {

    sessionStorage.removeItem('adminToken')

    navigate('/admin-login', { replace: true })

  }

  const menuItems = [
    {
      id: 'dashboard',
      icon: '▦',
      label: 'Dashboard'
    },
    {
      id: 'courses',
      icon: '▤',
      label: 'Courses'
    },
    {
      id: 'registrations',
      icon: '♙',
      label: 'Registrations'
    }
  ]

  return (

    <div className="admin-dashboard">

      {/* SIDEBAR */}

      <aside className="admin-sidebar">

        <div className="sidebar-brand">
          <div className="brand-icon">CH</div>

          <div>
            <h2>CourseHub</h2>
            <span>ADMIN PORTAL</span>
          </div>
        </div>

        <div className="sidebar-menu">

          <p className="sidebar-label">MAIN MENU</p>

          {menuItems.map((item) => (

            <button
              key={item.id}
              className={`sidebar-link ${
                activeTab === item.id ? 'active' : ''
              }`}
              onClick={() => setActiveTab(item.id)}
            >

              <span className="menu-icon">{item.icon}</span>

              <span>{item.label}</span>

              {activeTab === item.id && (
                <span className="active-indicator"></span>
              )}

            </button>

          ))}

        </div>

        <div className="sidebar-bottom">

          <div className="admin-profile">
            <div className="profile-avatar">A</div>

            <div className="profile-details">
              <strong>Administrator</strong>
              <span>Super Admin</span>
            </div>
          </div>

          <button className="sidebar-logout" onClick={handleLogout}>
            <span>↪</span>
            Logout
          </button>

        </div>

      </aside>

      {/* MAIN CONTENT */}

      <main className="dashboard-main">

        <header className="dashboard-header">

          <div>
            <span className="header-subtitle">COURSE MANAGEMENT SYSTEM</span>

            <h1>
              {activeTab === 'dashboard' && 'Dashboard Overview'}
              {activeTab === 'courses' && 'Manage Courses'}
              {activeTab === 'registrations' && 'Student Registrations'}
            </h1>

            <p>Welcome back, Admin! Manage your platform here.</p>
          </div>

          <div className="header-admin">
            <div className="header-avatar">A</div>

            <div>
              <strong>Admin</strong>
              <span>Administrator</span>
            </div>
          </div>

        </header>

        {error && (
          <div className="dashboard-error">
            {error}
          </div>
        )}

        {loading ? (

          <div className="dashboard-loading">
            Loading Dashboard...
          </div>

        ) : (

          <>

            {/* DASHBOARD TAB */}

            {activeTab === 'dashboard' && (

              <section className="dashboard-content">

                <div className="welcome-banner">
                  <div>
                    <span>ADMIN DASHBOARD</span>
                    <h2>Welcome to CourseHub!</h2>
                    <p>
                      Monitor your courses and student registrations
                      from one place.
                    </p>
                  </div>

                  <div className="welcome-icon">✦</div>
                </div>

                <div className="stats-grid">

                  <div className="stat-card courses-stat">

                    <div className="stat-icon">▤</div>

                    <div>
                      <p>Total Courses</p>
                      <h2>{courses.length}</h2>
                      <span>Available courses</span>
                    </div>

                  </div>

                  <div className="stat-card registrations-stat">

                    <div className="stat-icon">♙</div>

                    <div>
                      <p>Total Registrations</p>
                      <h2>{registrations.length}</h2>
                      <span>Registered students</span>
                    </div>

                  </div>

                </div>

                <div className="dashboard-info">

                  <h3>Quick Overview</h3>

                  <p>
                    Use the sidebar menu to manage your courses
                    and student registrations.
                  </p>

                  <div className="quick-actions">

                    <button onClick={() => setActiveTab('courses')}>
                      <span>▤</span>
                      Manage Courses →
                    </button>

                    <button onClick={() => setActiveTab('registrations')}>
                      <span>♙</span>
                      View Registrations →
                    </button>

                  </div>

                </div>

              </section>

            )}

            {/* COURSES TAB */}

            {activeTab === 'courses' && (

              <section className="management-content">
                <ManageCourses />
              </section>

            )}

            {/* REGISTRATIONS TAB */}

            {activeTab === 'registrations' && (

              <section className="management-content">
                <ManageRegistrations />
              </section>

            )}

          </>

        )}

      </main>

    </div>

  )

}

export default AdminDashboard


import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import '../styles/AdminLogin.css'

function AdminLogin() {

  const navigate = useNavigate()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (event) => {

    event.preventDefault()

    setError('')
    setLoading(true)

    try {

      const response = await fetch('http://localhost:8080/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username, password })
      })

      const responseText = await response.text()

      let data = {}

      if (responseText) {
        try {
          data = JSON.parse(responseText)
        } catch {
          data = {}
        }
      }

      if (!response.ok || !data.token) {
        throw new Error('Invalid username or password')
      }

      sessionStorage.setItem('adminToken', data.token)

      navigate('/admin-dashboard')

    } catch (err) {

      if (err instanceof TypeError) {
        setError('Unable to connect to server. Please try again.')
      } else {
        setError(err.message)
      }

    } finally {
      setLoading(false)
    }
  }

  return (

    <div className="admin-login-page">

      <Navbar />

      <section className="admin-login-section">

        <div className="login-container">

         

          {/* RIGHT LOGIN FORM */}

          <div className="admin-login-card">

            <div className="admin-login-icon">
              🔐
            </div>

            <span className="admin-label">
              ADMINISTRATOR LOGIN
            </span>

            <h2>Welcome Back!</h2>

            <p className="admin-description">
              Sign in to access your administration dashboard.
            </p>

            <form onSubmit={handleLogin}>

              <div className="admin-form-group">

                <label>Username</label>

                <input
                  type="text"
                  placeholder="Enter admin username"
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  autoComplete="username"
                  required
                />

              </div>

              <div className="admin-form-group">

                <label>Password</label>

                <div className="password-input-wrapper">

                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    autoComplete="current-password"
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </button>

                </div>

              </div>

              {error && (
                <p className="admin-error">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="admin-login-button"
                disabled={loading}
              >
                {loading ? 'Signing in...' : 'Login to Dashboard →'}
              </button>

            </form>

            <div className="admin-login-footer">
              <span>🔒</span>
              Secure Admin Access
            </div>

            <Link to="/" className="back-home-link">
              ← Back to Home
            </Link>

          </div>

        </div>

      </section>

    </div>
  )
}

export default AdminLogin

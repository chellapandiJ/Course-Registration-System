
import Navbar from '../components/Navbar'
import CourseList from '../components/CourseList'
import '../styles/Home.css'

function Home() {

  return (
    <div className="home-page">

      <Navbar />

      {/* Hero Section */}
      <section className="hero">

        <div className="hero-content">

          <span className="hero-tag">
            ✦ LEARN WITHOUT LIMITS
          </span>

          <h1>
            Unlock Your Potential.
            <span> Build Your Future.</span>
          </h1>

          <p>
            Explore industry-focused courses, learn from
            expert trainers and take the next step in your career.
          </p>

          <a href="#courses" className="hero-btn">
            Explore Courses <span>→</span>
          </a>

          <div className="hero-info">
            <div>
              <strong>Practical</strong>
              <small>Learning</small>
            </div>

            <div>
              <strong>Expert</strong>
              <small>Trainers</small>
            </div>

            <div>
              <strong>Career</strong>
              <small>Focused</small>
            </div>
          </div>

        </div>

        <div className="hero-visual">

          <div className="visual-circle">
            <div className="visual-icon">🎓</div>
            <h2>Learn. Grow.</h2>
            <h2 className="blue-text">Succeed.</h2>
            <p>Your journey starts here.</p>
          </div>

          <div className="floating-card">
            🚀 Start Learning
          </div>

        </div>

      </section>

      {/* Courses Section */}
      <section className="courses-section" id="courses">

        <div className="section-title">
          <span>OUR PROGRAMS</span>
          <h2>Explore Popular Courses</h2>
          <p>
            Choose a learning path that matches your career goals.
          </p>
        </div>

        <CourseList />

      </section>

      {/* Features Section */}
      <section className="why-section">

        <div className="section-title">
          <span>WHY COURSEHUB</span>
          <h2>Learn Skills That Matter</h2>
        </div>

        <div className="feature-grid">

          <div className="feature-card">
            <div>📚</div>
            <h3>Quality Learning</h3>
            <p>
              Structured courses designed for practical knowledge.
            </p>
          </div>

          <div className="feature-card">
            <div>👨‍🏫</div>
            <h3>Expert Trainers</h3>
            <p>
              Learn from trainers who guide your learning journey.
            </p>
          </div>

          <div className="feature-card">
            <div>⚡</div>
            <h3>Easy Registration</h3>
            <p>
              Find your course and register in just a few steps.
            </p>
          </div>

        </div>

      </section>

      {/* Footer */}
      <footer className="footer">
        <h2>🎓 CourseHub</h2>
        <p>Learn Today. Lead Tomorrow.</p>
        <small>© 2026 CourseHub. All Rights Reserved.</small>
      </footer>

    </div>
  )
}

export default Home

import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getTasks, deleteTask } from '../services/api'
import './Dashboard.css'

function Dashboard() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchTasks = async () => {
    try {
      setLoading(true)
      setError('')
      const data = await getTasks()
      setTasks(Array.isArray(data) ? data : data.results || [])
    } catch (err) {
      setError(
        err.response?.status === 401
          ? 'Please log in to view your tasks.'
          : 'Unable to load tasks. Check your backend server.'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTasks()
  }, [])

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return

    try {
      await deleteTask(id)
      setTasks((previous) => previous.filter((task) => task.id !== id))
    } catch {
      setError('Unable to delete task. Please try again.')
    }
  }

  const completed = tasks.filter((task) => task.status === 'Completed').length
  const pending = tasks.filter((task) => task.status === 'Pending').length

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h2>TaskFlow</h2>
        <nav>
          <Link to="/">Dashboard</Link>
          <Link to="/tasks/new">Create Task</Link>
        </nav>
        <button
          className="logout-button"
          onClick={() => {
            localStorage.clear()
            window.location.href = '/login'
          }}
        >
          Logout
        </button>
      </aside>

      <main className="main-content">
        <header className="dashboard-header">
          <div>
            <h1>My Dashboard</h1>
            <p>Manage your tasks and stay productive.</p>
          </div>
          <Link className="add-button" to="/tasks/new">
            + Add New Task
          </Link>
        </header>

        <section className="stats">
          <div className="stat-card">
            <span>Total Tasks</span>
            <h2>{tasks.length}</h2>
          </div>
          <div className="stat-card">
            <span>Pending</span>
            <h2>{pending}</h2>
          </div>
          <div className="stat-card">
            <span>Completed</span>
            <h2>{completed}</h2>
          </div>
        </section>

        <section className="task-section">
          <div className="task-heading">
            <h2>My Tasks</h2>
            <button onClick={fetchTasks}>Refresh</button>
          </div>

          {loading && <p className="message">Loading tasks...</p>}

          {error && <p className="error-message">{error}</p>}

          {!loading && !error && tasks.length === 0 && (
            <div className="empty-state">
              <h3>No tasks found</h3>
              <p>Create your first task to get started.</p>
              <Link to="/tasks/new">Create Task</Link>
            </div>
          )}

          {!loading && tasks.map((task) => (
            <article className="task-card" key={task.id}>
              <div>
                <h3>{task.title}</h3>
                <p>{task.description || 'No description provided'}</p>
                <span className={`status ${task.status === 'Completed' ? 'done' : 'pending'}`}>
                  {task.status}
                </span>
              </div>

              <div className="task-actions">
                <Link to={`/tasks/${task.id}`}>View</Link>
                <Link to={`/tasks/${task.id}/edit`}>Edit</Link>
                <button onClick={() => handleDelete(task.id)}>Delete</button>
              </div>
            </article>
          ))}
        </section>
      </main>
    </div>
  )
}

export default Dashboard
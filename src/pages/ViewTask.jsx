

import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getTasks } from '../services/api'
import './CreateTask.css'

function ViewTask() {
  const { id } = useParams()
  const [task, setTask] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchTask = async () => {
      try {
        const data = await getTasks()
        const tasks = Array.isArray(data) ? data : data.results || []

        const selectedTask = tasks.find(
          (item) => String(item.id) === String(id)
        )

        if (!selectedTask) {
          setError('Task not found.')
          return
        }

        setTask(selectedTask)
      } catch {
        setError('Unable to load task details. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchTask()
  }, [id])

  if (loading) {
    return (
      <div className="create-task-page">
        <p>Loading task...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="create-task-page">
        <div className="create-task-card">
          <p className="task-error">{error}</p>
          <Link to="/">Back to Dashboard</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="create-task-page">
      <div className="create-task-card">
        <Link to="/" className="back-link">
          ← Back to Dashboard
        </Link>

        <h1>Task Details</h1>

        <label>Task Title</label>
        <p>{task.title}</p>

        <label>Description</label>
        <p>{task.description || 'No description provided'}</p>

        <label>Status</label>
        <p>{task.status}</p>

        <div className="form-actions">
          <Link to={`/tasks/${id}/edit`} className="cancel-button">
            Edit Task
          </Link>

          <Link to="/" className="cancel-button">
            Dashboard
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ViewTask

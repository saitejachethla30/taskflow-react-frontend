import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { createTask } from '../services/api'
import './CreateTask.css'

function CreateTask() {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    title: '',
    description: '',
    status: 'Pending',
  })

  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!form.title.trim()) {
      setError('Task title is required.')
      return
    }

    try {
      setLoading(true)

      await createTask({
        title: form.title.trim(),
        description: form.description.trim(),
        status: form.status,
      })

      navigate('/')
    } catch (err) {
      setError(
        err.response?.data?.detail ||
        'Unable to create task. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="create-task-page">
      <div className="create-task-card">
        <Link to="/" className="back-link">← Back to Dashboard</Link>

        <h1>Create New Task</h1>
        <p>Add a new task to your TaskFlow workspace.</p>

        {error && <div className="task-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <label>Task Title</label>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Enter task title"
            maxLength={200}
            required
          />

          <label>Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Describe your task..."
            rows={5}
          />

          <label>Status</label>
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
          >
            <option value="Pending">Pending</option>
            <option value="Completed">Completed</option>
          </select>

          <div className="form-actions">
            <Link to="/" className="cancel-button">Cancel</Link>

            <button type="submit" disabled={loading}>
              {loading ? 'Saving...' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CreateTask
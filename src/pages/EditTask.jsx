
import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { updateTask } from '../services/api'
import api from '../services/api'
import './CreateTask.css'

function EditTask() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    title: '',
    description: '',
    status: 'Pending',
  })

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchTask = async () => {
      try {
        const response = await api.get(`/tasks/${id}/`)
        setForm({
          title: response.data.title || '',
          description: response.data.description || '',
          status: response.data.status || 'Pending',
        })
      } catch {
        setError('Unable to load task for editing.')
      } finally {
        setLoading(false)
      }
    }

    fetchTask()
  }, [id])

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
      setSaving(true)

      await updateTask(id, {
        title: form.title.trim(),
        description: form.description.trim(),
        status: form.status,
      })

      navigate('/')
    } catch (err) {
      setError(
        err.response?.data?.detail ||
        'Unable to update task. Please try again.'
      )
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="create-task-page">
        <p>Loading task...</p>
      </div>
    )
  }

  return (
    <div className="create-task-page">
      <div className="create-task-card">
        <Link to="/" className="back-link">
          ← Back to Dashboard
        </Link>

        <h1>Edit Task</h1>
        <p>Update your task details.</p>

        {error && <div className="task-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <label>Task Title</label>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            maxLength={200}
            required
          />

          <label>Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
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
            <Link to="/" className="cancel-button">
              Cancel
            </Link>

            <button type="submit" disabled={saving}>
              {saving ? 'Updating...' : 'Update Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default EditTask

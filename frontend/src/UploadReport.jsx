
import { useState } from 'react'
import { createMedicalReport } from './services/api'

function UploadReport({ onUploadSuccess }) {
  const [formData, setFormData] = useState({
    patient_name: '',
    report_title: '',
    report_type: '',
    report_date: '',
    description: '',
  })

  const [file, setFile] = useState(null)
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!file) {
      setMessage('Please select a report file.')
      return
    }

    const data = new FormData()

    Object.entries(formData).forEach(([key, value]) => {
      data.append(key, value)
    })

    data.append('file', file)

    try {
      setLoading(true)
      setMessage('')

      await createMedicalReport(data)

      setMessage('Success: Medical report uploaded successfully!')

      setFormData({
        patient_name: '',
        report_title: '',
        report_type: '',
        report_date: '',
        description: '',
      })

      setFile(null)
      e.target.reset()

      onUploadSuccess()

    } catch (error) {
      console.error(error)
      setMessage(
        error.response?.data
            ? 'Upload failed: ' + JSON.stringify(error.response.data)
            : 'Upload failed. Please check your internet or backend connection.'
    )
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="upload-section">
      <h2>Upload Medical Report</h2>

      <form onSubmit={handleSubmit} className="upload-form">

        <label>Patient Name</label>
        <input
          type="text"
          name="patient_name"
          value={formData.patient_name}
          onChange={handleChange}
          required
        />

        <label>Report Title</label>
        <input
          type="text"
          name="report_title"
          value={formData.report_title}
          onChange={handleChange}
          required
        />

        <label>Report Type</label>
        <input
          type="text"
          name="report_type"
          value={formData.report_type}
          onChange={handleChange}
          required
        />

        <label>Report Date</label>
        <input
          type="date"
          name="report_date"
          value={formData.report_date}
          onChange={handleChange}
          required
        />

        <label>Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
        />

        <label>Medical Report File</label>
        <input
          type="file"
          accept=".pdf,.jpg,.jpeg,.png"
          onChange={(e) => setFile(e.target.files[0])}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? 'Uploading...' : 'Upload Report'}
        </button>

        {message && <p>{message}</p>}

      </form>
    </section>
  )
}

export default UploadReport


import { useEffect, useState } from 'react'
import UploadReport from './UploadReport'
import './App.css'
import { getMedicalReports,deleteMedicalReport } from './services/api'

function App() {
  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchReports()
  }, [])

  const fetchReports = async () => {
    try {
      const response = await getMedicalReports()
      setReports(response.data)
    } catch (error) {
      console.error('Error fetching reports:', error)
      setError('Unable to load medical reports.')
    } finally {
      setLoading(false)
    }
  }
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this medical report?'
    )

    if (!confirmDelete) return

    try {
      await deleteMedicalReport(id)
      await fetchReports()
      alert('Medical report deleted successfully!')
    } catch (error) {
      console.error('Error deleting report:', error)
      alert('Unable to delete medical report. Please try again.')
    }
  }



  return (
    <div className="app-container">

      <aside className="sidebar">
        <h2>MedPredict AI</h2>
        <nav>
          <a className="active" href="#">Dashboard</a>
          <a href="#">Medical Reports</a>
          <a href="#">Image Analysis</a>
          <a href="#">Report History</a>
          <a href="#">Settings</a>
        </nav>
      </aside>

      <main className="main-content">

        <header className="topbar">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome to MedPredict AI</p>
          </div>
          <div className="profile">Admin</div>
        </header>

        <section className="welcome-card">
          <h2>Medical Report Management</h2>
          <p>
            Upload, organize and explore your medical reports
            in one place.
          </p>
        </section>
        <UploadReport onUploadSuccess={fetchReports} />

        <section className="stats-container">

          <div className="stat-card">
            <h3>Total Reports</h3>
            <h2>{reports.length}</h2>
            <p>Uploaded reports</p>
          </div>

          <div className="stat-card">
            <h3>Pending Analysis</h3>
            <h2>Not tracked</h2>
            <p>Analysis status is not implemented yet</p>
          </div>

          <div className="stat-card">
            <h3>Processed Reports</h3>
            <h2>Not tracked</h2>
            <p>Processing status is not implemented yet</p>
          </div>

        </section>

        <section className="recent-section">
          <h2>Recent Medical Reports</h2>

          {loading && <p>Loading reports...</p>}

          {error && <p>{error}</p>}

          {!loading && !error && reports.length === 0 && (
            <p>No reports available yet.</p>
          )}

          {!loading && !error && reports.length > 0 && (
            <div className="reports-list">
              {reports.map((report) => (
                <div className="report-item" key={report.id}>
                  <h3>{report.report_title}</h3>
                  <p>Patient: {report.patient_name}</p>
                  <p>Type: {report.report_type}</p>
                  <p>Date: {report.report_date}</p>
                  {report.file && (
                    <a
                      href={report.file.startsWith('http')
                      ? report.file
                      : `http://127.0.0.1:8000${report.file}`
                    }
                      target="_blank"
                      rel="noreferrer"
                    >
                      View uploaded file
                    </a>
                  )}
                  <button
                    onClick={() => handleDelete(report.id)}
                    className="delete-button"
                  >
                    Delete Report
                  </button>
                </div>
              ))}
            </div>
          )}

        </section>

      </main>
    </div>
  )
}

export default App

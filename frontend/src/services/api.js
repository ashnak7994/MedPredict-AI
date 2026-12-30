
import axios from 'axios'

const API = axios.create({
  baseURL: 'http://127.0.0.1:8000/api/',
})

export const getMedicalReports = () => {
  return API.get('medical-reports/')
}

export const createMedicalReport = (formData) => {
  return API.post('medical-reports/', formData)
}
export const deleteMedicalReport = (id) => {
  return API.delete(`medical-reports/${id}/`)
}
export default API

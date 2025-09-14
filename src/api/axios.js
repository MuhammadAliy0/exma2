import axios from 'axios'

const API_BASE = process.env.REACT_APP_API_BASE || 'https://api.example.com'

const instance = axios.create({
  baseURL: API_BASE,
  timeout: 15000,
})

// request interceptor (e.g., attach token)
instance.interceptors.request.use((config) => {
  // const token = localStorage.getItem('token')
  // if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// response interceptor (global error handling)
instance.interceptors.response.use(
  (res) => res,
  (error) => {
    // normalize error
    const err = error.response ? error.response.data : { message: error.message }
    return Promise.reject(err)
  }
)

export default instance

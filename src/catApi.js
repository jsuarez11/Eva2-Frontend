import axios from 'axios'

const catApi = axios.create({
  baseURL: 'https://api.thecatapi.com/v1',
})

catApi.interceptors.request.use(
  (config) => {
    const key = import.meta.env.VITE_CAT_KEY

    config.headers['x-api-key'] = key

    return config
  },
  (error) => {
    return Promise.reject(error)
  },
)

export default catApi

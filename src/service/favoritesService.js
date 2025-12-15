import api from '@/api'

export default {
  getFavorites(params) {
    return api.get('/favorites', { params })
  },
  createFavorite(payload) {
    return api.post(`/favorites`, payload)
  },
  deleteFavorite(id) {
    return api.delete(`/favorites/${id}`)
  },
}

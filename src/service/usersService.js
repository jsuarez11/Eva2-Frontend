import api from '@/api'

export default {
  getUsers() {
    return api.get('/users')
  },
  changeRole(id, payload) {
    return api.patch(`/users/${id}/role`, payload)
  },
}

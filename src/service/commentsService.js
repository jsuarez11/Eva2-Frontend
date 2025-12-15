import api from '@/api'

export default {
  getComments(prodId) {
    return api.get(`/comments/${prodId}`)
  },
  postComment(payload) {
    return api.post('/comments', payload)
  },
  deleteComment(id) {
    return api.delete(`/comments/${id}`)
  },
}

import api from '@/api'

export default {
  getProducts(filters = {}) {
    return api.get('/products', {
      params: filters,
    })
  },
  getProductoPorId(id) {
    return api.get(`/products/${id}`)
  },
  crearProducto(payload) {
    return api.post('/products', payload)
  },
  editarProducto(payload, id) {
    return api.post(`/products/${id}`, payload)
  },
  eliminarProducto(id) {
    return api.delete(`/products/${id}`)
  },
}

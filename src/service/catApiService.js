import catApi from '@/catApi'

export default {
  getCats(limite) {
    return catApi.get(`/images/search?limit=${limite}`)
  },
}

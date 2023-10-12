import axios, { AxiosError } from 'axios'

/**
 * Instância do axios para a aplicação inteira
 */
const Api = axios.create({})

Api.interceptors.response.use(undefined, (error) => {
  console.warn('Erro na requisição:', (error as AxiosError)?.response?.data)
  throw error
})

export default Api

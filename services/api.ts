import axios from 'axios'

const Api = axios.create({})

/**
 * Intercepta a resposta da requisição e verifica se o status é 401
 */
Api.interceptors.response.use((response) => {
    if (response.status === 401) {
        alert('TODO: Logout')
    }

    return response
})

export default Api

import axios from 'axios'
const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL

export const fetchEvents = async () => {
    const url = `${BASE_URL}/event`
    try {
        const res = await axios.get(url)
        return res.data
    } catch (error) {
        console.error(error)
    }
}

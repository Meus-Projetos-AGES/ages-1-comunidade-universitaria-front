import axios from 'axios'
import { IEvent } from '../../shared/IEvent'
const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL

export const fetchEvents = async (): Promise<IEvent[]> => {
    const url = `${BASE_URL}/event`
    try {
        const res = await axios.get<IEvent[]>(url)
        return res.data
    } catch (error) {
        console.error(error)
    }
}

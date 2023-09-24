import axios from 'axios'
import { IEvent } from '../../shared/IEvent'
const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL
const eventUrl = `${BASE_URL}/event`

/**
 * Busca todos os eventos cadastrados
 */
export const fetchEvents = async (): Promise<IEvent[]> => {
    try {
        const res = await axios.get<IEvent[]>(eventUrl)
        return res.data
    } catch (error) {
        console.error(error)
    }
}

/**
 * Busca um evento específico por id
 * @param id Id do evento
 */
export const fetchEventById = async (id: number): Promise<IEvent> => {
    try {
        const res = await axios.get<IEvent>(`${eventUrl}/${id}`)
        return res.data
    } catch (error) {
        console.error(error)
    }
}

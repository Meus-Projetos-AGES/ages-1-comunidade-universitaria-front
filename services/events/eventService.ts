import { IEvent } from '../../shared/IEvent'
import Api from '../api'
const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL
const eventUrl = `${BASE_URL}/event`

/**
 * Busca todos os eventos cadastrados
 */
export const fetchEvents = async (): Promise<IEvent[]> => {
    try {
        const res = await Api.get<IEvent[]>(eventUrl)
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
        const res = await Api.get<IEvent>(`${eventUrl}/${id}`)
        return res.data
    } catch (error) {
        console.error(error)
    }
}

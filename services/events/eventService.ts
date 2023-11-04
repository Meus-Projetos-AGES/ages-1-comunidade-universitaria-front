import { ICreateEventRequest } from '../../shared/ICreateEvent'
import { IEvent } from '../../shared/IEvent'
import { ITag } from '../../shared/ITag'
import Api from '../api'
const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL
const eventUrl = `${BASE_URL}/event`
/**
 * Busca todos os eventos cadastrados
 */
export const fetchEvents = async (title?: string): Promise<IEvent[]> => {
  const res = await Api.get<IEvent[]>(
    `${eventUrl}${title ? `?search=${title}` : ''}`,
  )
  return res.data
}

/**
 * Busca um evento específico por id
 * @param id Id do evento
 */
export const fetchEventById = async (id: number): Promise<IEvent> => {
  const res = await Api.get<IEvent>(`${eventUrl}/${id}`)
  return res.data
}

export const postEvent = async (newEvent: ICreateEventRequest) => {
  const res = await Api.post<IEvent>(eventUrl, newEvent)
  return res.data
}

export const fetchEventByTags = async (tags: ITag[]): Promise<IEvent[]> => {
  const res = await Api.get<IEvent[]>(`${eventUrl}?tags=${tags.join(',')}`)
  return res.data
}

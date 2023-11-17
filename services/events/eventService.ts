import dayjs from 'dayjs'
import customParseFormat from 'dayjs/plugin/customParseFormat'
import { ICadastroEvento } from '../../shared/ICadastroEvento'
import { IEvent } from '../../shared/IEvent'
import { ITag } from '../../shared/ITag'
import Api from '../api'
const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL
const eventUrl = `${BASE_URL}/event`
const eventUserUrl = `${BASE_URL}/event_users`
dayjs.extend(customParseFormat)

interface SearchEventQuery {
  search?: string
  userId?: number
  creatorId?: number
  past?: boolean
}
/**
 * Busca todos os eventos cadastrados
 */
export const fetchEvents = async (
  eventQuery: SearchEventQuery,
): Promise<IEvent[]> => {
  const res = await Api.get<IEvent[]>(`${eventUrl}`, { params: eventQuery })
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

export const subscribeUser = async (
  idUser: number,
  idEvent: number,
): Promise<IEvent> => {
  const res = await Api.put<IEvent>(`${eventUserUrl}/${idEvent}`, {
    userId: idUser,
  })
  return res.data
}

export const unsubscribeUser = async (
  idUser: number,
  idEvent: number,
): Promise<void> => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const res = await Api.delete<IEvent>(`${eventUserUrl}/${idEvent}`, {
    data: { userId: idUser },
  })
  return
}

export const postEvent = async (
  cadastroEvento: ICadastroEvento,
): Promise<IEvent> => {
  const date = dayjs(
    `${cadastroEvento.date} ${cadastroEvento.time}`,
    'DD/MM/YYYY HH:mm',
  )

  const event: Partial<IEvent> = {
    title: cadastroEvento.eventName,
    description: cadastroEvento.description,
    date: date.format(),
    address: cadastroEvento.address,
    spot: cadastroEvento.spot,
    photoURL: 'https://picsum.photos/700',
  }

  const res = await Api.post<IEvent>(eventUrl, event)
  return res.data
}

export const fetchEventByTags = async (tags: ITag[]): Promise<IEvent[]> => {
  const res = await Api.get<IEvent[]>(`${eventUrl}?tags=${tags.join(',')}`)
  return res.data
}

export const fetchUsersEvents = async (userId) => {
  const res = await Api.get<IEvent[]>(`${eventUserUrl}/${userId}`)
  return res.data
}

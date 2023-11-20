import { ICreateEventRequest } from '../../shared/ICreateEvent'
import { IEvent } from '../../shared/IEvent'
import { ITag } from '../../shared/ITag'
import { getFormDataByObject } from '../../utils/getFormDataByObject'
import Api from '../api'
const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL
const eventUrl = `${BASE_URL}/event`
const eventUserUrl = `${BASE_URL}/event_users`

interface SearchEventQuery {
  search?: string
  userId?: number
  creatorId?: number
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

export const postEvent = async (newEvent: ICreateEventRequest) => {
  const base64EventImage = newEvent.eventImage.base64
  const filenameEventImage = newEvent.eventImage.uri.split('/').pop()
  const base64Response = await fetch(
    `data:image/jpeg;base64,${base64EventImage}`,
  )
  const blob = await base64Response.blob()
  const fileEventFile = new File([blob], filenameEventImage, {
    type: 'image/jpeg',
  })

  const formData = getFormDataByObject({
    ...newEvent,
    eventImage: fileEventFile,
  })

  const res = await Api.post<IEvent>(eventUrl, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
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
  const res = await Api.delete<IEvent>(`${eventUserUrl}/${idEvent}`, {
    data: { userId: idUser },
  })
  return
}

export const fetchEventByTags = async (tags: ITag[]): Promise<IEvent[]> => {
  const res = await Api.get<IEvent[]>(`${eventUrl}?tags=${tags.join(',')}`)
  return res.data
}

export const fetchUsersEvents = async (userId) => {
  const res = await Api.get<IEvent[]>(`${eventUserUrl}/${userId}`)
  return res.data
}

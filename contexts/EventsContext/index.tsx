import { ReactNode, createContext, useState } from 'react'
import { postEvent, putEvent } from '../../services/events/eventService'
import { ICreateEventRequest } from '../../shared/ICreateEvent'
import { IEvent } from '../../shared/IEvent'

interface IEventsContext {
  searchField: string
  setSearchField: (searchField: string) => void
  createEvent: (newEvent: ICreateEventRequest) => Promise<IEvent>
  editEvent: (
    eventId: number,
    editEvent: ICreateEventRequest,
  ) => Promise<IEvent>
  loading: boolean
}

export const EventsContext = createContext<IEventsContext>({
  searchField: '',
  setSearchField: () => {},
  createEvent: () => Promise.reject(),
  editEvent: () => Promise.reject(),
  loading: false,
})

export function EventsProvider({ children }: { children: ReactNode }) {
  const [searchField, setSearchField] = useState<string>('')
  const [loading, setLoading] = useState(false)

  async function createEvent(newEvent: ICreateEventRequest) {
    try {
      setLoading(true)

      const resp = await postEvent(newEvent)
      return resp
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  async function editEvent(eventId: number, newEvent: ICreateEventRequest) {
    try {
      setLoading(true)

      const resp = await putEvent(eventId, newEvent)
      return resp
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <EventsContext.Provider
      value={{ searchField, setSearchField, createEvent, loading, editEvent }}
    >
      {children}
    </EventsContext.Provider>
  )
}

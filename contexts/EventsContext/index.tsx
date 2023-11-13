import { ReactNode, createContext, useState } from 'react'
import {
  postEvent,
  subscribeUser,
  unsubscribeUser,
} from '../../services/events/eventService'
import { ICreateEventRequest } from '../../shared/ICreateEvent'
import { IEvent } from '../../shared/IEvent'

interface IEventsContext {
  searchField: string
  setSearchField: (searchField: string) => void
  createEvent: (newEvent: ICreateEventRequest) => Promise<IEvent>
  loading: boolean
  subscribeEvent: (userId: number, eventId: number) => Promise<IEvent>
  unsubscribeEvent: (userId: number, eventId: number) => Promise<void>
}

export const EventsContext = createContext<IEventsContext>({
  searchField: '',
  loading: false,
  setSearchField: () => {},
  createEvent: () => Promise.reject(),
  subscribeEvent: () => Promise.reject(),
  unsubscribeEvent: () => Promise.reject(),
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

  async function subscribeEvent(userId: number, eventId: number) {
    try {
      setLoading(true)

      const resp = await subscribeUser(userId, eventId)
      return resp
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  async function unsubscribeEvent(userId: number, eventId: number) {
    try {
      setLoading(true)

      const resp = await unsubscribeUser(userId, eventId)
      return resp
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <EventsContext.Provider
      value={{
        searchField,
        setSearchField,
        createEvent,
        loading,
        subscribeEvent,
        unsubscribeEvent,
      }}
    >
      {children}
    </EventsContext.Provider>
  )
}

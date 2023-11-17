import { ReactNode, createContext, useState } from 'react'
import { IEvent } from '../../shared/IEvent'
import {
  subscribeUser,
  unsubscribeUser,
} from '../../services/events/eventService'

interface IEventsContext {
  searchField: string
  setSearchField: (searchField: string) => void
  loading: boolean
  subscribeEvent: (userId: number, eventId: number) => Promise<IEvent>
  unsubscribeEvent: (userId: number, eventId: number) => Promise<void>
}

export const EventsContext = createContext<IEventsContext>({
  searchField: '',
  setSearchField: () => {},
  loading: false,
  subscribeEvent: () => Promise.reject(),
  unsubscribeEvent: () => Promise.reject(),
})

export function EventsProvider({ children }: { children: ReactNode }) {
  const [searchField, setSearchField] = useState<string>('')
  const [loading, setLoading] = useState<boolean>(false)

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
        loading,
        subscribeEvent,
        unsubscribeEvent,
      }}
    >
      {children}
    </EventsContext.Provider>
  )
}

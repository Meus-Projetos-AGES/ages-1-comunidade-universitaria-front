import { ReactNode, createContext, useState } from 'react'

interface IEventsContext {
    searchField: string
    setSearchField: (searchField: string) => void
}

export const EventsContext = createContext<IEventsContext>({
    searchField: '',
    setSearchField: () => {},
})

export function EventsProvider({ children }: { children: ReactNode }) {
    const [searchField, setSearchField] = useState<string>('')
    return (
        <EventsContext.Provider value={{ searchField, setSearchField }}>
            {children}
        </EventsContext.Provider>
    )
}

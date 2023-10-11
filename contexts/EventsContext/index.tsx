import { ReactNode, createContext, useState } from 'react'

interface IEventContext {
    searchField: string
    setSearchField: (searchField: string) => void
}

export const EventContext = createContext<IEventContext>({
    searchField: '',
    setSearchField: () => {},
})

export function EventProvider({ children }: { children: ReactNode }) {
    const [searchField, setSearchField] = useState<string>('')
    return (
        <EventContext.Provider value={{ searchField, setSearchField }}>
            {children}
        </EventContext.Provider>
    )
}

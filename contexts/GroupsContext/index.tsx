import { ReactNode, createContext, useState } from 'react'

interface IGroupsContext {
    searchField: string
    setSearchField: (searchField: string) => void
}

export const GroupsContext = createContext<IGroupsContext>({
    searchField: '',
    setSearchField: () => {},
})

export function GroupsProvider({ children }: { children: ReactNode }) {
    const [searchField, setSearchField] = useState<string>('')
    return (
        <GroupsContext.Provider value={{ searchField, setSearchField }}>
            {children}
        </GroupsContext.Provider>
    )
}

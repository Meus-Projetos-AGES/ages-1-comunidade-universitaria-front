import { ReactNode, createContext, useState } from 'react'
import { useQuery } from 'react-query'
import { Queries } from '../../services/query'
import { getAllTags } from '../../services/tags/tagService'
import { ITags } from '../../shared/ITags'

interface ITagsContext {
  tags: ITags[]
  selectedTags: number[]
  setSelectedTags: (selectedTags: number[]) => void
  loading: boolean
}

export const TagsContext = createContext<ITagsContext>({
  tags: [],
  selectedTags: [],
  setSelectedTags: () => {},
  loading: false,
})

export function TagsProvider({ children }: { children: ReactNode }) {
  const { data: tags, isLoading: loading } = useQuery(
    [Queries.GET_TAGS],
    () => {
      return getAllTags()
    },
    {},
  )

  const [selectedTags, setSelectedTags] = useState<number[]>([])

  return (
    <TagsContext.Provider
      value={{ tags, loading, selectedTags, setSelectedTags }}
    >
      {children}
    </TagsContext.Provider>
  )
}

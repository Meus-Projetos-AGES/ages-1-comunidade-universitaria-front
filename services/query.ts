import { QueryClient } from 'react-query'

export const queryClient = new QueryClient()

export enum Queries {
  GET_EVENTS = 'GET_EVENTS',
  GET_EVENT_BY_ID = 'GET_EVENT_BY_ID',
  GET_PAST_EVENTS = 'GET_PAST_EVENTS',
  GET_GROUPS = 'GET_GROUPS',
  GET_GROUP_BY_ID = 'GET_GROUP_BY_ID',
  GET_TAGS = 'GET_TAGS',
  GET_USERS = 'GET_USERS',
  GET_COMMUNITIES = 'GET_COMMUNITIES',
  GET_HOME = 'GET_HOME',
}

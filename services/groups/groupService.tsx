import axios from 'axios'
import { useMutation, useQuery } from 'react-query'
import { IGroup } from '../../shared/IGroup'
import { ICreateGroup } from '../../shared/ICreateGroup'

const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL
const groupsUrl = `${BASE_URL}/groups`

export function addGroup(_group: ICreateGroup) {
    const { data } = useMutation<ICreateGroup>('groups', async () => {
        return axios.post(groupsUrl, data)
    })
}

export function getGroups() {
    const { data } = useQuery<IGroup[]>('groups', async () => {
        const response = await fetch(groupsUrl)
        const data = await response.json()
        return data
    })
}
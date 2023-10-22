import { useMemo } from 'react'
import { IEvent } from '../shared/IEvent'

export function useFirstEventsOfMonth(events: IEvent[]) {
  const firstEventsOfMonth = useMemo(() => {
    if (!events) return []

    const eventsArray: number[] = []
    const monthsArray: number[] = []

    events.forEach((e) => {
      const month = new Date(e.date).getMonth()

      if (!monthsArray.includes(month)) {
        eventsArray.push(e.eventId)
        monthsArray.push(month)
      }
    })

    return eventsArray
  }, [events])

  return firstEventsOfMonth
}

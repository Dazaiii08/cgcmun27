export type ScheduleEvent = { name: string; start: string; end?: string; venue?: string; description?: string }
export type ScheduleDay = { id: string; label: string; date: string; events: ScheduleEvent[] }

/**
 * Detailed timetable has not been provided yet. When it is, add entries to `events`, e.g.
 * { name: 'Opening Ceremony', start: '09:00', end: '10:00', venue: 'To be announced', description: '...' }
 */
export const SCHEDULE: ScheduleDay[] = [
  { id: 'day-1', label: 'Day One', date: '30 January 2027', events: [] },
  { id: 'day-2', label: 'Day Two', date: '31 January 2027', events: [] },
]

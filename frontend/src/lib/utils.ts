export const cn = (...classes: Array<string | undefined | false | null>) =>
  classes.filter(Boolean).join(' ')

export const formatDateTime = (iso: string) =>
  new Intl.DateTimeFormat('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(iso))

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
  }).format(new Date(iso))

export const formatDurationHours = (hours: number) => `${hours.toFixed(1)}h`

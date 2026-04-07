const ruDateFormatter = new Intl.DateTimeFormat('ru-RU', {
  day: '2-digit',
  month: 'short',
})

const ruFullDateFormatter = new Intl.DateTimeFormat('ru-RU', {
  day: '2-digit',
  month: 'long',
  year: 'numeric',
})

function pad(value) {
  return String(value).padStart(2, '0')
}

export function getTodayKey(date = new Date()) {
  const year = date.getFullYear()
  const month = pad(date.getMonth() + 1)
  const day = pad(date.getDate())

  return `${year}-${month}-${day}`
}

export function formatShortDate(dateKey) {
  const date = new Date(`${dateKey}T12:00:00`)
  return ruDateFormatter.format(date)
}

export function formatFullDate(date = new Date()) {
  return ruFullDateFormatter.format(date)
}

export function getLastDays(count, endDate = new Date()) {
  return Array.from({ length: count }, (_, index) => {
    const date = new Date(endDate)
    date.setDate(endDate.getDate() - (count - 1 - index))

    return {
      key: getTodayKey(date),
      label: formatShortDate(getTodayKey(date)),
      weekday: date.toLocaleDateString('ru-RU', { weekday: 'short' }),
    }
  })
}


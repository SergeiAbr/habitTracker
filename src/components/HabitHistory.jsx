import { getLastDays } from '../utils/date'

function HabitHistory({ habit, onToggleDate, currentDate }) {
  const days = getLastDays(30)

  return (
    <div className="habit-history">
      <div className="habit-history__heading">
        <span>Последние 30 дней</span>
        <strong>{habit.history?.[currentDate] ? 'Сегодня выполнено' : 'Сегодня не выполнено'}</strong>
      </div>

      <div className="habit-history__grid">
        {days.map((day) => {
          const isDone = Boolean(habit.history?.[day.key])
          const isToday = day.key === currentDate

          return (
            <button
              key={day.key}
              type="button"
              className={isToday ? (isDone ? 'day-chip today done' : 'day-chip today') : isDone ? 'day-chip done' : 'day-chip'}
              onClick={() => onToggleDate(habit.id, day.key)}
              title={`${day.label} · ${isDone ? 'выполнено' : 'не выполнено'}`}
              aria-label={`${day.label} ${day.weekday} ${isDone ? 'выполнено' : 'не выполнено'}`}
            >
              <span>{day.label}</span>
              <small>{day.weekday}</small>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default HabitHistory

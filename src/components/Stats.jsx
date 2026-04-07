import { getLastDays, getTodayKey } from '../utils/date'

function Stats({ habits }) {
  const total = habits.length
  const completedToday = habits.filter((habit) => habit.history?.[getTodayKey()]).length
  const last30Days = getLastDays(30).map((day) => day.key)
  const totalMarks = habits.reduce(
    (sum, habit) =>
      sum + last30Days.filter((dayKey) => habit.history?.[dayKey]).length,
    0
  )

  return (
    <div className="stats">
      <div className="stat-card">
        <span>Всего</span>
        <strong>{total}</strong>
      </div>
      <div className="stat-card">
        <span>Выполнено сегодня</span>
        <strong>{completedToday}</strong>
      </div>
      <div className="stat-card">
        <span>Отметок за 30 дней</span>
        <strong>{totalMarks}</strong>
      </div>
    </div>
  )
}

export default Stats

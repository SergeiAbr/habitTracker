import HabitHistory from './HabitHistory'

function HabitItem({ habit, currentDate, onEdit, onDelete, onToggleDate }) {
  return (
    <li className={habit.history?.[currentDate] ? 'habit-item completed' : 'habit-item'}>
      <div className="habit-main">
        <div>
          <h3>{habit.title}</h3>
          <p>{habit.category}</p>
        </div>
        <span className="goal-badge">{habit.goal}</span>
      </div>

      <HabitHistory habit={habit} onToggleDate={onToggleDate} currentDate={currentDate} />

      <div className="habit-actions">
        <button type="button" className="toggle-button" onClick={() => onToggleDate(habit.id, currentDate)}>
          {habit.history?.[currentDate] ? 'Снять отметку за сегодня' : 'Отметить сегодня'}
        </button>
        <button type="button" className="secondary-button" onClick={() => onEdit(habit)}>
          Редактировать
        </button>
        <button type="button" className="danger-button" onClick={() => onDelete(habit.id)}>
          Удалить
        </button>
      </div>
    </li>
  )
}

export default HabitItem

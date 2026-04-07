import HabitItem from './HabitItem'

function HabitList({ habits, onEdit, onDelete, onToggleDate, currentDate }) {
  return (
    <ul className="habit-list">
      {habits.map((habit) => (
        <HabitItem
          key={habit.id}
          habit={habit}
          currentDate={currentDate}
          onEdit={onEdit}
          onDelete={onDelete}
          onToggleDate={onToggleDate}
        />
      ))}
    </ul>
  )
}

export default HabitList

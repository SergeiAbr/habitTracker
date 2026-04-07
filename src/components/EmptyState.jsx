function EmptyState({ hasHabits, searchTerm, filter }) {
  let title = 'Пока нет привычек'
  let description = 'Добавьте первую привычку через форму слева, чтобы начать вести историю по дням.'

  if (hasHabits && searchTerm) {
    title = 'Поиск ничего не нашёл'
    description = 'Попробуйте другое слово или очистите строку поиска.'
  } else if (hasHabits && filter !== 'Все') {
    title = 'В этом фильтре ничего нет'
    description = 'Смените фильтр или отметьте привычку в нужный день.'
  }

  return (
    <div className="empty-state">
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  )
}

export default EmptyState

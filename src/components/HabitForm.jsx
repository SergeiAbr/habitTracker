function HabitForm({ formValues, editingHabit, onChange, onSubmit, onCancel }) {
  const isEditing = Boolean(editingHabit)

  return (
    <div>
      <div className="section-heading">
        <h2>{isEditing ? 'Редактировать привычку' : 'Добавить привычку'}</h2>
        <p>Заполните форму, чтобы создать новую привычку или изменить существующую.</p>
      </div>

      <form className="habit-form" onSubmit={onSubmit}>
        <label>
          Название
          <input
            type="text"
            name="title"
            value={formValues.title}
            onChange={onChange}
            placeholder="Например: Читать 20 минут"
          />
        </label>
        <label>
          Категория
          <input
            type="text"
            name="category"
            value={formValues.category}
            onChange={onChange}
            placeholder="Например: Обучение"
          />
        </label>
        <label>
          Цель
          <input
            type="text"
            name="goal"
            value={formValues.goal}
            onChange={onChange}
            placeholder="Например: 20 страниц"
          />
        </label>

        <div className="form-actions">
          <button type="submit" className="primary-button">
            {isEditing ? 'Сохранить изменения' : 'Добавить привычку'}
          </button>
          {isEditing ? (
            <button type="button" className="secondary-button" onClick={onCancel}>
              Отмена
            </button>
          ) : null}
        </div>
      </form>
    </div>
  )
}

export default HabitForm

import { useContext } from "react"
import { TodoItem, TasksContext } from "@/entities/todo"

const TodoList = (props) => {
  const { styles } = props

  const {
          tasks,
          filteredTasks,
      } = useContext(TasksContext)

    const hasTasks = tasks.length > 0
    const isEmptyFilteredTasks = filteredTasks?.length === 0

    if (!hasTasks) {
        return <div className={styles.emptyMessage}>There ara no tasks</div>
    }

    if (hasTasks && isEmptyFilteredTasks) {
      return <div className={styles.emptyMessage}>Tasks not found</div>
    }

    return (
        <ul className={styles.list}>
            {(filteredTasks ?? tasks).map((task) => (
              <TodoItem
                className={styles.item}
                key={task.id}
                {...task}  // task.id, task.title, task.isDone
              />
            ))}
      </ul>
    )
}

export default TodoList
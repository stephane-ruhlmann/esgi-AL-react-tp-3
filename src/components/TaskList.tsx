import type { Task } from "../types/task";
import { TaskItem } from "./TaskItem";

type TaskListProps = {
  tasks: Task[];
  onTaskDelete: (idToDelete: string) => void;
  onTaskToggle: (idToToggle: string) => void;
};

export function TaskList(props: TaskListProps) {
  return (
    <div>
      <h2>Gestionnaire de tâches</h2>
      {props.tasks.length === 0 ? (
        <p>Aucune tâche</p>
      ) : (
        <ul>
          {props.tasks.map((task) => {
            return (
              <TaskItem
                id={task.id}
                key={task.id}
                title={task.title}
                completed={task.completed}
                onTaskDelete={props.onTaskDelete}
                onTaskToggle={props.onTaskToggle}
              />
            );
          })}
        </ul>
      )}
    </div>
  );
}

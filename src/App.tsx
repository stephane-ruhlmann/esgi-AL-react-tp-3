import "./App.css";
import { useState } from "react";
import { type Task } from "./types/task";
import { TaskList } from "./components/TaskList";
import { TaskForm } from "./components/TaskForm";

type GreetingProps = {
  name: string;
};

function Greeting(props: GreetingProps) {
  return (
    <div>
      <h1>Bonjour {props.name} !</h1>
    </div>
  );
}

const initialTasks: Task[] = [
  {
    id: "task-1",
    title: "Faire le TP React",
    completed: true,
  },
  {
    id: "task-2",
    title: "Faire le projet final React",
    completed: false,
  },
  {
    id: "task-3",
    title: "Finir son année",
    completed: false,
  },
];

function App() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  function handleTaskDelete(taskIdToDelete: string) {
    const tasksUpdated = tasks.filter((task) => task.id !== taskIdToDelete);
    setTasks(tasksUpdated);
  }

  function handleTaskToggle(taskIdToToggle: string) {
    const updatedTasks = tasks.map((task) =>
      task.id === taskIdToToggle
        ? { ...task, completed: !task.completed }
        : task
    );
    setTasks(updatedTasks);
  }

  function handleClear() {
    setTasks([]);
  }

  function handleCreateTask(taskTitle: string) {
    const newTask: Task = {
      id: Date.now().toString(),
      title: taskTitle,
      completed: false,
    };

    setTasks([...tasks, newTask]);
  }

  return (
    <div>
      <Greeting name="George" />
      <p>Vous avez {tasks.length} tâches !</p>
      <TaskForm onTaskCreated={handleCreateTask} />
      <TaskList
        tasks={tasks}
        onTaskDelete={handleTaskDelete}
        onTaskToggle={handleTaskToggle}
      />
      <button onClick={handleClear}>Tout supprimer</button>
    </div>
  );
}

export default App;

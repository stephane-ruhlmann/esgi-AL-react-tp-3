type TaskItemProps = {
  id: string;
  title: string;
  completed: boolean;
  onTaskDelete: (idToDelete: string) => void;
  onTaskToggle: (idToToggle: string) => void;
};

export function TaskItem(props: TaskItemProps) {
  const style = props.completed ? { textDecoration: "line-through" } : {};

  function onDeleteClick() {
    props.onTaskDelete(props.id);
  }

  function onTitleClick() {
    props.onTaskToggle(props.id);
  }

  return (
    <li style={style}>
      <span style={{ cursor: "pointer" }} onClick={onTitleClick}>
        {props.title}
      </span>
      <button onClick={onDeleteClick} style={{ marginLeft: "10px" }}>
        x
      </button>
    </li>
  );
}

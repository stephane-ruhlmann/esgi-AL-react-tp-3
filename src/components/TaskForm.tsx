import { useState } from "react";

type TaskFormProps = {
  onTaskCreated: (title: string) => void;
};

export function TaskForm(props: TaskFormProps) {
  const [inputTitle, setInputTitle] = useState("");
  const [message, setMessage] = useState("");

  return (
    <form>
      <label>Ajouter une tâche</label>
      <input
        placeholder="Titre de la tâche"
        value={inputTitle}
        onChange={(event) => {
          const text = event.target.value;
          setInputTitle(text);
        }}
      />
      <button
        onClick={() => {
          if (inputTitle.trim().length > 0) {
            props.onTaskCreated(inputTitle.trim());
            setMessage("");
            setInputTitle("");
          } else {
            setMessage("Erreur : le titre est obligatoire");
          }
        }}
        type="button"
      >
        Valider
      </button>
      {message && <p>{message}</p>}
    </form>
  );
}

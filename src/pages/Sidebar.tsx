import { useSelector } from "react-redux";
import type { RootState } from "../types/storeType";

export const Sidebar = () => {
  const notes = useSelector((state: RootState) => state.notesReducer.notesList);

  const totalNotes = notes.length;
  const lastNote = notes[notes.length - 1] ?? null;

  return (
    <div>
      <h2>Panel de notas</h2>
      <p>Total de notas: {totalNotes}</p>

      <p>Última nota agregada:</p>
      {lastNote ? (
        <div>
          <p>{lastNote.title}</p>
          <p>{lastNote.description}</p>
        </div>
      ) : (
        <p>Aún no hay notas</p>
      )}
    </div>
  );
};
import { v4 as uuid } from "uuid";

export default function AddList({ updateBoard }) {
  const addList = () => {
    const title = prompt("List name");
    if (!title) return;

    updateBoard(prev => ({
      ...prev,
      lists: [...prev.lists, { id: uuid(), title, cards: [] }]
    }));
  };

  return <button onClick={addList}>+ Add List</button>;
}

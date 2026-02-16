import { v4 as uuid } from "uuid";

export default function AddCard({ listId, updateBoard }) {
  const addCard = () => {
    const text = prompt("Card text");
    if (!text) return;

    updateBoard(prev => ({
      ...prev,
      lists: prev.lists.map(list =>
        list.id === listId
          ? { ...list, cards: [...list.cards, { id: uuid(), text }] }
          : list
      )
    }));
  };

  return <button onClick={addCard}>+ Add Card</button>;
}

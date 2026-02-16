import Card from "./Card";
import AddCard from "./AddCard";
import FadeIn from "../animations/FadeIn";

export default function List({ list, updateBoard }) {
  return (
    <FadeIn>
      <div className="list">
        <h3>{list.title}</h3>

        {list.cards.map(card => (
          <Card key={card.id} card={card} listId={list.id} updateBoard={updateBoard}/>
        ))}

        <AddCard listId={list.id} updateBoard={updateBoard}/>
      </div>
    </FadeIn>
  );
}

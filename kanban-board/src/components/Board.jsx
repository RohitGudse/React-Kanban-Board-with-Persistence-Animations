import List from "./List";
import AddList from "./AddList";

export default function Board({ board, updateBoard }) {
  return (
    <div className="board">
      {board.lists.map(list => (
        <List key={list.id} list={list} updateBoard={updateBoard} />
      ))}
      <AddList updateBoard={updateBoard} />
    </div>
  );
}

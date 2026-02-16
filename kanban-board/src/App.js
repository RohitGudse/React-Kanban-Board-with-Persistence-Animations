import Header from "./components/Header";
import Board from "./components/Board";
import useLocalStorage from "./useLocalStorage";

export default function App() {

  const [board, setBoard] = useLocalStorage("kanban", {
    lists: []
  });

  return (
    <div>
      <Header />
      <Board board={board} updateBoard={setBoard} />
    </div>
  );
}

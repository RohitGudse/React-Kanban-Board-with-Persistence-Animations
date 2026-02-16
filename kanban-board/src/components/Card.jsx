import ScaleIn from "../animations/ScaleIn";

export default function Card({ card }) {
  return (
    <ScaleIn>
      <div className="card">{card.text}</div>
    </ScaleIn>
  );
}

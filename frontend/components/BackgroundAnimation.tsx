export default function BackgroundAnimation() {
  return (
    <div className="area">
      <ul className="circles">
        {Array.from({ length: 22 }).map((_, index) => (
          <li key={index}></li>
        ))}
      </ul>
    </div>
  );
}
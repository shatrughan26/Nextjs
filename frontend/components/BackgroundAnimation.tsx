import Image from "next/image";

export default function BackgroundAnimation() {
  return (
    <div className="area">
      <ul className="flowers">
        {Array.from({ length: 22 }).map((_, index) => (
          <li key={index}>
            <Image
              src="/svg_marygold.svg"
              alt="Marigold"
              width={40}
              height={40}
              className="flower-img"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
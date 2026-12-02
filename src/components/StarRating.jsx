export default function StarRating({ value, onSelect }) {
  return (
    <>
      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
        <button
          key={i}
          className="star"
          onClick={() => onSelect(i)}
          style={{ color: i <= value ? 'orange' : '#ccc' }}
        >
          ★
        </button>
      ))}
    </>
  );
}

const getRandomColor = () => {
  const colors = [
    "bg-pink-400",
    "bg-blue-400",
    "bg-green-400",
    "bg-yellow-400",
    "bg-purple-400",
    "bg-red-400",
  ];

  return colors[Math.floor(Math.random() * colors.length)];
};

const RandomBox = ({ id }) => {
  const color = getRandomColor();

  return (
    <div
      className={`flex justify-center items-center w-80 h-80 text-white font-bold rounded ${color}`}
    >
      Box {id}
    </div>
  );
};

export default RandomBox;

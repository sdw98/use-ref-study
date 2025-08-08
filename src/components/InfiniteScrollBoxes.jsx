import { useEffect, useRef, useState } from "react";
import RandomBox from "./RandomBox";

const InfiniteScrollBoxes = () => {
  const [boxes, setBoxes] = useState([]);

  const loaderRef = useRef(null);

  const loadMoreBoxes = () => {
    setBoxes((prev) => {
      const start = prev.length;
      const newBoxes = Array.from({ length: 12 }, (_, i) => ({
        id: start + i + 1,
      }));

      return [...prev, ...newBoxes];
    });
  };

  useEffect(() => {
    loadMoreBoxes();
  }, []);

  //   useEffect(() => {
  //     const observer = new IntersectionObserver((entries) => {
  //       if (entries[0].isIntersecting) {
  //         loadMoreBoxes();
  //       }
  //     });

  //     if (loaderRef.current) {
  //       observer.observe(loaderRef.current);
  //     }

  //     return () => {
  //       if (loaderRef.current) {
  //         observer.unobserve(loaderRef.current);
  //       }
  //     };
  //   }, []);

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
        {boxes.map((box) => (
          <RandomBox key={box.id} id={box.id} />
        ))}
      </div>
      <div
        ref={loaderRef}
        className="bg-transparent text-transparent h-10 flex justify-center items-center mt-20"
      >
        InfiniteScroll
      </div>
    </div>
  );
};

export default InfiniteScrollBoxes;

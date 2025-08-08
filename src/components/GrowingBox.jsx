import { useEffect, useRef } from "react";

const GrowingBox = () => {
  const boxRef = useRef(null);

  const test = () => {
    boxRef.current.style.width = "320px";
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;

      console.log(scrollY);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div
      ref={boxRef}
      className="flex justify-center items-center w-40 h-40 bg-pink-400 transition-all"
    >
      GrowingBox
    </div>
  );
};

export default GrowingBox;

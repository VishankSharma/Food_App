import { useRef } from "react";

const HorizontalScroll = ({ children ,Title}) => {
  const scrollRef = useRef(null);

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -300, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 300, behavior: "smooth" });
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between ">
        <div><h2 className="text-xl font-bold">{Title}</h2></div>
        <div className="flex gap-3 pr-2">
          <button onClick={scrollLeft}>
            <div className="w-[28px] h-[30px] rounded-full bg-gray-200 p-1 opacity-60">
              <img
                className="w-[20px] h-[20px]"
                src="https://cdn-icons-png.flaticon.com/512/507/507257.png"
                alt="left"
              />
            </div>
          </button>
          <button onClick={scrollRight}>
            <div className="w-[28px] h-[30px] rounded-full bg-gray-200 p-1">
              <img
                className="w-[20px] h-[20px]"
                src="https://static.thenounproject.com/png/arrow-icon-1920806-512.png"
                alt="right"
              />
            </div>
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-hidden scroll-smooth"
      >
      {children}
      </div>
    </div>
  );
};

export default HorizontalScroll;

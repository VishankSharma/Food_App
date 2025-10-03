import HorizontalScroll from "./HorizontalScroll";

export default function FoodCarousel({ carousel, carouselTitle }) {

  return (
    <div className="w-full my-10 ml-2 p-2">

      <HorizontalScroll Title={carouselTitle} >
        {carousel && carousel.length > 0 ? (carousel.map((item) => (
          <div key={item.id} className="flex flex-col items-center min-w-[150px] cursor-pointer">
            <img
              src={"https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/" + item.imageId}
              alt="img"
            />
          </div>
        ))) : (
          Array(7)
            .fill(0)
            .map((_, i) => (
              <div
                key={i}
                className="flex-shrink-0 w-[150px] h-[150px] bg-gray-100 animate-pulse rounded-full"
              ></div>
            ))
        )
        }
      </HorizontalScroll>
    </div>
  );
}

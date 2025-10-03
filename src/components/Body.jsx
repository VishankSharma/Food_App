import { Link } from "react-router-dom";
import BrandCards from "./BrandCards";
import Card from "./Card";
import FoodCarousel from "./FoodCarousel";
import HorizontalScroll from "./HorizontalScroll";
import Resturant from "./Resturant";
import useSwiggyData from "../utils/useSwiggyData";
import { useSelector } from "react-redux";
import CardContainer from "./CardContainer";

const Body = () => {
    const { allCards, restaurants, resTitle, carousel, carouselTitle, topRestaurants, topRestaurantsTitle } = useSwiggyData();
    const query = useSelector((state) => state.search.query)
    const filter = query ? restaurants.filter((c) => c.info.name.toLowerCase().includes(query.toLowerCase())) : null
    console.log(filter)

    return filter ? (
        <div className="my-10 mx-4 p-4">
            <CardContainer restaurants={filter} />
        </div>
    ) : (
        <div className="px-36">
            <FoodCarousel carousel={carousel} carouselTitle={carouselTitle} />
            <div className="ml-6">
                <hr className="border-t-3 text-gray-300 mb-10" />
                <HorizontalScroll Title={topRestaurantsTitle}>
                    {topRestaurants && topRestaurants.length > 0
                        ? topRestaurants.map((e) => (
                            <div className="mr-3 mt-6" key={e.info.id}>
                                <Link to={`/resmenu/${e.info.id}`}>
                                    <Card
                                        url={e.info.cloudinaryImageId}
                                        name={e.info.name}
                                        avgRating={e.info.avgRating}
                                        avgTime={e.info.sla.slaString}
                                        cuisines={e.info.cuisines}
                                        areaName={e.info.areaName}
                                        classname="w-[280px]"
                                    />
                                </Link>
                            </div>
                        ))
                        : (
                            Array(4)
                                .fill(0)
                                .map((_, i) => (
                                    <div
                                        key={i}
                                        className="flex-shrink-0 w-[280px] h-[200px] bg-gray-100 animate-pulse rounded mt-6"
                                    ></div>
                                ))
                        )
                    }

                </HorizontalScroll>
                <hr className="border-t-3 text-gray-300 mt-10" />
            </div>

            <Resturant restaurants={restaurants} resTitle={resTitle} />
            <BrandCards allCards={allCards} />
        </div>

    )
}

export default Body;
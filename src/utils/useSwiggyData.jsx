import { useState, useEffect } from "react";

const useSwiggyData = () => {
  const [allCards, setAllCards] = useState([]);

  const fetchData = async () => {
    const data = await fetch(
      "https://www.swiggy.com/dapi/restaurants/list/v5?lat=28.639514&lng=77.4106671&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"
    );
    const json = await data.json();
    setAllCards(json.data.cards);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const restaurants = allCards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants || [];
  const topRestaurants = allCards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants || [];
  const topRestaurantsTitle = allCards[1]?.card?.card?.header.title || " "
  const resTitle = allCards[2]?.card?.card?.title || "";
  const carousel = allCards[0]?.card?.card?.gridElements?.infoWithStyle?.info || [];
  const carouselTitle = allCards[0]?.card?.card?.header?.title || "";

  return { allCards, restaurants, resTitle, carousel,carouselTitle,topRestaurants,topRestaurantsTitle};
};

export default useSwiggyData;

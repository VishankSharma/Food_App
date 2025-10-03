import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import useBestPlace from "../utils/useSwiggyData";

const BrandCards = ({allCards}) => {
  
    const brandCards = allCards
    .map((c) => (
        c.card?.card
    ))
    .filter((c) =>( 
        c?.["@type"]?.includes("BrandsContent")
    ))
     
    const [showAll, setShowAll] = useState(Array(brandCards.length).fill(false));

    const handleShowMore = (index)=>{
       const update = [...showAll]
       update[index] = true
       setShowAll(update)
    }

    return (
        <div>
            {brandCards.map((c,index)=>{
            const brands = c.brands || [];
            const displayedBrands = showAll[index] ? brands : brands.slice(0,12)

            return (
            <div className="m-6" key={index}>
            <hr className="border-t-3 text-gray-300 my-8" />
            <h1 className="font-bold text-2xl mb-6">{c.title}</h1>
            <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {
                    displayedBrands.map((p,index) => (
                        <li key={index} ><Link to={p.link}><button className="w-full h-[75px] border-2 border-gray-300 rounded-2xl px-6 py-4 font-bold text-gray-700">
                            {p.text}
                        </button></Link></li>
                    ))
                }
                
                 {!showAll[index] && brands.length > 12 && (
                <li>
                  <button
                    onClick={() => handleShowMore(index)}
                    className="w-full h-[75px] border-2 border-gray-300 rounded-2xl px-6 py-4 font-bold text-gray-700"
                  >
                    Show More
                  </button>
                </li>
              )}
            </ul>
        </div>
           
                )
})}
        </div>
    )
}

export default BrandCards;
import { useEffect, useRef, useState } from "react"
import ResMenuContainer from "./ResMenuContainer"
import { useParams } from "react-router-dom"
import SimmerMenu from "./SimmerMenu"
import HorizontalScroll from "./HorizontalScroll"
const Resmenu = () => {

    const [resList, setResList] = useState([])
    const { id } = useParams()

    const getResList = async () => {
        const data = await fetch("https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=21.99740&lng=79.00110&restaurantId=" + id)
        const json = await data.json();
        setResList(json)
    }



    useEffect(() => {
        getResList()
    }, [id])

    const info = resList?.data?.cards[2]?.card?.card?.info;
    const offersinfo = resList?.data?.cards[3]?.card?.card?.gridElements?.infoWithStyle?.offers;

    const {
        name,
        cuisines = [],    // make sure it defaults to []
        sla = {},
        areaName,
        avgRating,
        costForTwoMessage,
        totalRatingsString
    } = info || " "



    return resList.length == 0 ? (<div className="w-6/12 mx-auto text-center" ><SimmerMenu /></div>) : (
        <div className="w-6/12 mx-auto">
            <div className="w-6/12 ">
                <h1 className="text-2xl font-bold mt-4">{name}</h1>
            </div>
            <div className="bg-gradient-to-b from-gray-50 to-gray-300 w-full h-auto p-4 pt-0 my-4 rounded-4xl rounded-t-none">
                <div className=" border border-gray-300 p-6 rounded-2xl rounded-t-0 bg-white">
                    <div className="flex items-center space-x-2 pb-0">
                        <span className="text-green-600 font-bold">★</span>
                        <span className="font-semibold">{avgRating} ({totalRatingsString})</span>
                        <span className="text-gray-500">•</span>
                        <span className="font-semibold">{costForTwoMessage}</span>
                    </div>
                    <h1 className="text-sm font-bold text-orange-500 my-2 underline cursor-pointer">{cuisines.length ? cuisines.join(', ') : ''}</h1>
                    <div >
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-gray-300 "></div>
                            <div>
                                <span className="text-sm font-semibold"> Outlet </span> <span className="text-sm text-gray-500">{areaName}</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-gray-300 "></div>
                            <div>
                                <span className="text-sm font-semibold"> 50-60 mins</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <HorizontalScroll>
                {offersinfo.map((e) => (
                    <div
                        key={e.info.offerIds[0]}
                        className="flex gap-3 p-4 mt-4 border border-gray-200 rounded-2xl min-w-[250px]"
                    >
                        <img
                            className="w-[50px]"
                            src={`https://media-assets.swiggy.com/swiggy/image/upload/${e.info.offerLogo}`}
                            alt=""
                        />
                        <div>
                            <h1 className="font-bold">{e.info.header}</h1>
                            <h2>{e.info.primaryDescription}</h2>
                        </div>
                    </div>
                ))}
            </HorizontalScroll>

            <div className="mt-[32px] mb-[16px] text-center">
                <h1 className="font-semibold tracking-widest text-gray-500">MENU</h1>
            </div>
            <hr className="text-gray-300" />
            <ResMenuContainer resList={resList} />
        </div>

    )
}

export default Resmenu
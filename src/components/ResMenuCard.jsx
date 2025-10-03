import { useState } from "react";
import { useDispatch } from "react-redux";
import { addItems } from "../utils/cartSlice";

const ResCardImg = ({ items }) => {
    const { name, imageId, price, variantsV2, description } = items?.card?.info || items;
    const [showMore, setShowMore] = useState(false);

    const dispatch = useDispatch();

    const handleAddItems= ({ name, imageId, price, description })=>{
        dispatch(addItems({ name, imageId, price, description }))
    }

    return (
        <div className="mb-4">
            <div className="flex mt-6 mb-6 gap-8">
                <div className="w-9/12">
                    <h1 className="font-semibold text-lg text-gray-800">{name}</h1>
                    <p className="font-semibold text-gray-900 mb-2 mt-1">
                        ₹ {price / 100 || variantsV2?.pricingModels?.[0]?.price / 100 || 200}
                    </p>
                    {description && (
                        <p className={`text-gray-700 text-sm ${showMore ? " " : 'line-clamp-3'}`}>
                            {description}
                        </p>
                    )}
                    {description && (!showMore &&
                        <span>
                            <button
                                onClick={() => setShowMore(true)}
                                className=" text-blue-600"
                            >
                                Show More
                            </button>
                        </span>
                    )}

                </div>
                <div className="relative">
                    <img
                        className="w-[170px] h-[150px] rounded-2xl mb-2"
                        src={
                            "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_300,h_300,c_fit/" +
                            imageId
                        }
                        alt={name}
                    />
                    <button onClick={()=>handleAddItems({ name, imageId, price, description })} className="py-2 px-4 w-25 absolute border rounded-lg bottom-0 left-1/2 -translate-x-1/2 bg-gray-800 text-white ">
                        Add
                    </button>
                </div>
            </div>
            <hr className="text-gray-300" />
        </div>
    );
};

const ResCardNoImg = ({ items }) => {
    const { name, price, variantsV2, description } = items.card.info;
    const [showMore, setShowMore] = useState(false);

     const dispatch = useDispatch();

    const handleAddItems= ()=>{
        dispatch(addItems("pizza"))
    }

    return (
        <div className="mb-4">
            <div className="flex mt-6 mb-6 gap-8 items-center justify-between">
                <div className="w-9/12">
                    <h1 className="font-semibold text-gray-800 text-lg">{name}</h1>
                    <p className="font-semibold text-gray-900 mb-2 mt-1">
                        ₹ {price / 100 || variantsV2?.pricingModels?.[0]?.price / 100 || 300}
                    </p>
                    {description && (
                        <p className={`text-gray-700 text-sm ${showMore ? " " : 'line-clamp-3'}`}>
                            {description}
                        </p>
                    )}
                    {description && (!showMore &&
                        <span>
                            <button
                                onClick={() => setShowMore(true)}
                                className="text-blue-600"
                            >
                                Show More
                            </button>
                        </span>
                    )}
                </div>
                <div className="pr-8">
                    <button className="py-2 px-4 w-25 rounded-xl bg-gray-800 text-white">Add</button>
                </div>
            </div>
            <hr className="text-gray-300" />
        </div>
    );
};

const Resmenucard = ({ items }) => {
    const { imageId } = items?.card?.info || items;
    return imageId ? <ResCardImg items={items} /> : <ResCardNoImg items={items} />;
};

export default Resmenucard;

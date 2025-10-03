import CardContainer from "./CardContainer";

const Resturant = ({restaurants,resTitle}) => {
   
    return (
       <>
      <div className="ml-6 mt-6">
          <h1 className="my-4 text-2xl font-bold mb-4">{resTitle}
            </h1>
           
        <div className="my-6 flex flex-wrap gap-3">
          <button className="border border-gray-300 px-4 py-1 rounded-2xl cursor-pointer">
            Filter
          </button>
          <button className="border border-gray-300 px-4 py-1 rounded-2xl cursor-pointer">
            Sort By
          </button>
          <button className="border border-gray-300 px-4 py-1 rounded-2xl cursor-pointer">
            Ratings 4+
          </button>
          <button className="border border-gray-300 px-4 py-1 rounded-2xl cursor-pointer">
            Pure Veg
          </button>
          <button className="border border-gray-300 px-4 py-1 rounded-2xl cursor-pointer">
            Offers
          </button>
          <button className="border border-gray-300 px-4 py-1 rounded-2xl cursor-pointer">
            Rs. 300-Rs. 600
          </button>
          <button className="border border-gray-300 px-4 py-1 rounded-2xl cursor-pointer">
            Less than Rs. 300
          </button>
        </div>
        <CardContainer restaurants={restaurants}/>
      </div>
        </>

    )
}

export default Resturant;
import Card from "./Card";
import SimmerContainer from "./SimmerContaine";
import { Link } from "react-router-dom";

const CardContainer = ({restaurants}) => {

  return restaurants.length == 0 ? <SimmerContainer/> : (

    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">
      {restaurants.map((e) => (
        <Link to={`/resmenu/${e.info.id}`} key={e.info.id}><Card url={e.info.cloudinaryImageId
        } name={e.info.name} avgRating={e.info.avgRating} avgTime={e.info.sla.slaString} cuisines={e.info.cuisines} areaName={e.info.areaName}
        /></Link>
      ))}

    </div>
  )
}

export default CardContainer;
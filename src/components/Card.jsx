const Card = (props) => {
  const { name, url, avgRating, avgTime, cuisines, areaName, classname } = props;
  return (
    <div className={` rounded-2xl ${classname} transition-all duration-200 ease-out 
  hover:scale-95` }>
      <img className="w-full h-[180px] rounded-2xl object-cover object-center" src={"https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/" + url} alt="" />
      <h1 className="font-bold px-2 pt-2.5 truncate">{name}</h1>
      <h2 className="font-bold px-2">{avgRating || 3.2} • {avgTime}</h2>
      <p className="px-2 truncate">{cuisines.join(", ")}</p>
      <p className="px-2">{areaName}</p>

    </div>

  )
}

export default Card;
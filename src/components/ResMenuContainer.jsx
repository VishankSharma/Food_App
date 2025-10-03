import { useState } from "react"
import Resmenucard from "./ResMenuCard"

const ResMenuContainer = ({ resList }) => {
    
    const cards = resList.data.cards[4].groupedCard.cardGroupMap.REGULAR.cards
    const catogery = cards.map((c) => (
        c.card.card
    )).filter((c) => (
        c?.["@type"]?.includes("ItemCategory")
    ))

    const [show, setShow] = useState(
        new Array(catogery.length).fill(false).map((val,i)=> i==0)
    );
    
    const set = (index)=>{
       setShow(prev=> prev.map((val,i)=>i == index ? !val : false))
    }


    return (
        <div className="mt-4">
            {catogery.map((cat,index) => (

                cat.itemCards && <div className="my-2 py-4 border-b-18 border-[#f2f2f3]" key={cat.categoryId}>
                    <button className="flex justify-between w-full pr-4" onClick={()=>set(index)}>
                        <h1 className=" font-bold">{cat.title} ({cat.itemCards ? cat.itemCards.length : 0})</h1>
                        <img className="w-[22px] " src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-_jPXtJt6OFsrFTfkpPMUQHYhkYlo76FAHQ&s" alt="" />
                    </button>
                    {
                        show[index] && <div>
                        {
                            cat?.itemCards?.map((card) => (
                                <Resmenucard items={card}/>
                            ))
                        }
                    </div>
                    }
                </div>


            ))}
        </div>
    )
}

export default ResMenuContainer
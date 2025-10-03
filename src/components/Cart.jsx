import { useState } from "react";
import { useDispatch, useSelector } from "react-redux"
import Resmenucard from "./ResMenuCard";

const Cart = () => {
    const [showMore, setShowMore] = useState(false);

    const cartList = useSelector((state) => state.cart.items)


    return cartList.length == 0 ? (<div className="text-center mt-4 p-2"><h1 className="text-xl font-semibold">add some items</h1></div>) : (

        <div className="w-6/12 m-auto">
            {
                cartList.map((item) => (
                    <Resmenucard items={item} />
                ))
            }
        </div>

    )
}

export default Cart
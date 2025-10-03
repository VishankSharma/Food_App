import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setQuery } from "../utils/searchSlice";
import { Link } from "react-router-dom";

const Header = () => {
    const [search, setSearch] = useState(false);
    const dispatch = useDispatch();

    const cartItems = useSelector((store) => store.cart.items)
    const query = useSelector((store) => store.search.query)



    return (
        <div className=" flex items-center justify-between shadow-lg sticky top-0 z-50 bg-white">
            <div className="px-30">
                <img className='w-[100px] h-[80px]' src="https://tse3.mm.bing.net/th/id/OIP._zHSsdDI6X5LnwpnBOMTswHaHa?pid=Api&P=0&h=180" alt="Logo" />
            </div>
            <div className="flex px-26 items-center ">
                <ul className="flex gap-5 text-[20px] items-center">
                    {search ? <li>
                        <div > <input type="text" className="px-8 p-2 rounded-lg bg-gray-100 w-[500px] text-gray-500" value={query} onChange={(e) => dispatch(setQuery(e.target.value))} autoFocus onBlur={() => setSearch(false)} placeholder="Search for Restaurant and Food" />
                            <button className="mx-2" >
                                <i class="fa-solid fa-magnifying-glass"></i>
                            </button></div>
                    </li> : <li className="px-8 cursor-pointer" onClick={() => setSearch(true)}>
                        <span className="mx-2">
                            <i class="fa-solid fa-magnifying-glass"></i>
                        </span>
                        <span>search</span>
                    </li>}
                    <li> <span className="mr-2" ><i class="fa-regular fa-percent"></i></span> <span>Offers <sup className="text-orange-400 font-semibold">New</sup></span></li>
                    <li>Help</li>
                    <li><span className="mr-2"><i class="fa-regular fa-user"></i></span> <span>Sign In</span></li>
                    <li><i class="fa-solid fa-cart-shopping"></i> <Link to="/cart" >Cart<sup className=" font-semibold">{cartItems.length}</sup></Link></li>
                </ul>
            </div>
        </div>
    );
}

export default Header;
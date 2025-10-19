import { FaHome, FaShoppingCart, FaHeart, FaUser, FaInfoCircle, FaBoxOpen } from "react-icons/fa";
import {NavLink } from "react-router-dom";
import Logo from "../Logo/Logo";
import Search from "./Search";
interface NavbarProps {
  onSearch: (query: string) => void;
}
function Navbar({ onSearch }: NavbarProps)
{
    return(
        <nav className="fixed z-20 flex bg-gradient-to-r from-blue-600 via-purple-400 to-pink-400 justify-between items-center p-7 h-12 w-full top-0">
           <Logo/>
           <Search onSearch={onSearch}/>
            <div className="flex gap-14 mr-[110px]">
        <NavLink to="/" className={({isActive})=> `relative group ${isActive ? "border-b-2 border-yellow-400" : "" }`}>
          <FaHome size={28} className=" transition-transform duration-300 hover:scale-125"/>
         <span className="absolute bottom-[-25px] left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs rounded px-2 py-1 opacity-0 group-hover:opacity-100 transition ">
      
            Home
          </span></NavLink>        
        <NavLink to="/Products" className= {({isActive})=> `relative group ${isActive ? "border-b-2 border-yellow-400" : "" }`}>
        <FaBoxOpen size={28} className=" transition-transform duration-300 hover:scale-125"/>
        <span className="absolute bottom-[-25px] left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs rounded px-2 py-1 opacity-0 group-hover:opacity-100 transition">
            Products
          </span></NavLink>
        
        <NavLink to="/Cart" className= {({isActive})=> `relative group ${isActive ? "border-b-2 border-yellow-400" : "" }`}>
           <FaShoppingCart size={28} className=" transition-transform duration-300 hover:scale-125"/>
        <span className="absolute bottom-[-25px] left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs rounded px-2 py-1 opacity-0 group-hover:opacity-100 transition">
            Cart
          </span></NavLink>
        <NavLink to="/Wishlist"  className= {({isActive})=> `relative group ${isActive ? "border-b-2 border-yellow-400" : "" }`}>
     <FaHeart size={28} className=" transition-transform duration-300 hover:scale-125"/>
        <span className="absolute bottom-[-25px] left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs rounded px-2 py-1 opacity-0 group-hover:opacity-100 transition">
            Wishlists
          </span></NavLink>
        <NavLink to="/Login" className={({isActive})=> `relative group ${isActive ? "border-b-2 border-yellow-400" : "" }`}>
        <FaUser size={28} className=" transition-transform duration-300 hover:scale-125"/>
        <span className="absolute bottom-[-25px] left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs rounded px-2 py-1 opacity-0 group-hover:opacity-100 transition">
            Login
          </span></NavLink>
        <NavLink to="/Aboutus" className={({isActive})=> `relative group ${isActive ? "border-b-2 border-yellow-400" : "" }`}>
        <FaInfoCircle size={28} className=" transition-transform duration-300 hover:scale-125"/>
        <span className="absolute bottom-[-25px] left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs rounded px-2 py-1 opacity-0 group-hover:opacity-100 transition">
            AboutUs
          </span></NavLink>
        </div>
        
        </nav>
    )
}
export default Navbar;
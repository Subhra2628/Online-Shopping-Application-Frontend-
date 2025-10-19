import { useNavigate } from "react-router-dom";
import {FaArrowUpRightFromSquare} from "react-icons/fa6";
import { Product_Data } from "../../Data/Product_Data";
import { FaHeart } from "react-icons/fa";
import { useState } from "react";
import { useEffect } from "react";
import Search from "../Header/Search";
interface HomeProps {
  searchQuery: string;
}
function Home({ searchQuery }: HomeProps)
{
   const uniquecategory=[];
   const categoryproduct=[];
   Product_Data.forEach((item)=>{
    if(!uniquecategory.includes(item.category))
    {
        uniquecategory.push(item.category);
        categoryproduct.push(item);
    }
   }
);
// const[search, setsearch]=useState();
// const[filtered, setfiltered]=useState<typeof Product_Data[0][]>([]);
const [iswishlist, wishlisted]=useState<number[]>([]);
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("wishlist") || "[]");
    const ids = saved.map((item: any) => item.id);
    wishlisted(ids);
  }, []);
  
function Wishlist(item: typeof Product_Data[0])
{

   let saved = JSON.parse(localStorage.getItem("wishlist")) || [];
     if (iswishlist.includes(item.id)) {
    saved = saved.filter((i: any) => i.id !== item.id);
    wishlisted(iswishlist.filter((id) => id !== item.id));
  } 
  else{
  saved.push(item);
  wishlisted([...iswishlist, item.id]);

  }
     localStorage.setItem("wishlist", JSON.stringify(saved));
}
    const navi=useNavigate();
    function Shop()
    {
       navi("/Products");
    }
    // function Searchh(query:string)
    // {
    //   setsearch(query);
    //   const data=Product_Data.filter((item)=>{
    //     const Matchtext=
    //     item.name.toLocaleLowerCase().includes(query.toLocaleLowerCase())||
    //   item.category.toLocaleLowerCase().includes(query.toLocaleLowerCase());
     

    // return Matchtext;
    //   });
    //   setfiltered(data);
    // }
    const productsToShow = searchQuery
  ? Product_Data.filter(
      (item) =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase())
    )
  : categoryproduct
    return(
        <>
        {/* <Search onSearch={Searchh}/> */}
        <section className="flex flex-col justify-center rounded-2xl items-center h-[80vh] w-full md:pt-12" style={{ backgroundImage:"linear-gradient(rgba(124, 121, 121, 0.6), rgba(2, 2, 2, 0.6)), url('/src/Picture/BannerEe.jpg')",}}>
        <h1 className="text-white mb-4 text-4xl md:text-6xl">Discover Amazing Details</h1>
        <p className="text-lg md:text-xl text-white mb-6">Shop the latest trends at unbeatable prices</p>
        <button onClick={Shop} className=" flex gap-2 bg-blue-500 py-3 px-6 font-semibold rounded-lg text-xl hover:bg-blue-700 text-white">Shop Now<FaArrowUpRightFromSquare size={18} className="mt-[2px]"/></button>
        </section>
     
  <section className="p-6 bg-gray-50 rounded">
  <h2 className="text-3xl text-center font-bold"><span className="bg-gray-200/50 text-gray-800 px-4 py-1 rounded-lg shadow-sm">Shop By Category</span></h2>
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 ">
    {/* {(searchQuery
  ? Product_Data.filter(
      (item) =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase())
    ): categoryproduct).map((item)=>( */}
    {productsToShow.map((item) => (
        <div  key={item.id}
        className="relative border rounded-xl shadow-md p-1 bg-gray-300/20 hover:shadow-2xl transition"
      >
        <div className="absolute top-2 right-2 group">
        <button onClick={()=>Wishlist(item)}><FaHeart className={`cursor-pointer  transition ${iswishlist.includes(item.id) ? "text-red-700" : "text-gray-400 hover:text-red-600"}`}/></button>
        <span className="absolute text-l px-1 text-white bg-blue-600 rounded right-[5px] top-6 opacity-0 group-hover:opacity-100 text-blue-800 transition-opacity">Wishlist</span>
        </div>
        <img src={item.image} alt={item.name} className="w-full h-45 rounded-md object-cover"/>
       <h3 className="text-sm mt-2 text-gray-500 uppercase tracking-wide">{item.category}</h3>
       <p className="text-gray-600 font-semibold text-lg">{item.name}</p>
       <p className="text-sm text-blue-500 font-medium">₹{item.price}</p>
  </div>
  ))}
  </div>
  </section>
    </>
    )
}
export default Home;
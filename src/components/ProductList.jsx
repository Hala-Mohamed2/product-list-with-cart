import Cart from "./Cart";
import products from "./ProductDetails";
import { MdOutlineAddShoppingCart } from "react-icons/md";




export default function ProductList({onAddToCart,cartItems ,onCrease , onDecrease}) {
return (
    <div>
        <h1 className="text-3xl font-bold">Desserts</h1>

        <div className="md:w-166 my-9 grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.map((product)=>{
                const inCartItem = cartItems.find((item)=> item.id === product.id)
                return(
                    <div key={product.id} className="relative">
                        <img className="w-full rounded-md" src={product.img} alt="" />
                        <div className="flex items-center justify-center">
                            {!inCartItem ? (
                                <button onClick={()=> onAddToCart(product)} className="absolute flex items-center text-sm gap-1 cursor-pointer font-medium border border-gray-700 py-1 px-6 bg-white rounded-3xl"><MdOutlineAddShoppingCart className="text-red-500"/> Add to Cart</button>
                            ):(
                                <div className="absolute bg-amber-700 text-white flex items-center justify-between gap-7 text-sm cursor-pointer font-medium py-1 px-6 rounded-3xl">
                                    <button className="text-[17px] cursor-pointer" onClick={()=> onDecrease(product.id)}>-</button>
                                    <span>{inCartItem.quantity}</span>
                                    <button className="text-[17px] cursor-pointer" onClick={()=> onCrease(product.id)}>+</button>
                                </div>
                            )}
                        </div>
                        <h4 className="text-gray-500 pt-9 text-[12px]">{product.spm}</h4>
                        <h1 className="text-md font-semibold">{product.title}</h1>
                        <span className="text-red-500 font-medium">${product.price}</span>
                </div>
                )
            })}
        </div>
    </div>
)
}

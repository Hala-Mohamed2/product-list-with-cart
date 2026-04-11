import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import { useState } from "react";
import OrderModel from "./components/OrderModel";

function App() {

  const [cartItems , setCartItems] = useState([]);

  const addToCart = (product)=>{
    setCartItems((prevItems)=>{
      const isExist = prevItems.find((item) => item.id === product.id)
      if(isExist){
        return prevItems
      }
      return [...prevItems,{...product, quantity: 1}]
    })
  }

  const onCrease = (productId) =>{
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === productId ? {...item, quantity: item.quantity + 1} : item
      )
    )
  }

  const onDecrease = (productId) => {
    setCartItems((prev)=>(
      prev.map((item)=>(
        item.id === productId ? {...item , quantity: item.quantity - 1} : item
      )).filter((item) => item.quantity > 0)
    ))
  }


  const [modelOpen , setModelOpen] = useState(false);
  const confirmOrder = () => setModelOpen(true);
  const resetOrder = () =>{
    setCartItems([]);
    setModelOpen(false);
  }

  return (
    <div className="container mx-auto py-13 flex md:items-start flex-col md:flex-col lg:flex-row gap-6 ">
      <ProductList onAddToCart={addToCart} cartItems={cartItems} onCrease={onCrease} onDecrease={onDecrease}/>
      <Cart setCartItems={setCartItems} cartItems={cartItems} confirmOrder={confirmOrder}/>
      {modelOpen&& (<OrderModel cartItems={cartItems} resetOrder={resetOrder}/>)}
    </div>
  )
}

export default App

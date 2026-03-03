

export default function Cart({cartItems , confirmOrder}) {
return (
    <div className="bg-white rounded-md md:w-77 p-4 h-auto">
        <div>
            <h1 className="text-2xl text-red-600 font-bold">Your Cart ({cartItems.length})</h1>
        </div>

        {cartItems.length === 0 ?(
            <div className="flex items-center justify-center flex-col gap-6">
                <img src="./images/illustration-empty-cart.svg" alt="" />
                <p className="text-[hsl(12,20%,44%)] text-sm font-medium">Your added items will appear here</p>
            </div>
        ):(
            <div>
                <ul>
                    {cartItems.map((item)=>(
                        <li className="flex items-center justify-between py-3 border-b border-gray-200">
                            <div >
                                <p className="text-[16px] font-semibold">{item.title}</p>
                                <p className="text-red-500 text-xs font-bold flex items-center gap-2">{item.quantity}x  <span className="text-gray-400 font-medium text-sm"> @ ${item.price}</span></p>
                            </div>
                            <img className="border-gray-500 cursor-pointer" src="./images/icon-remove-item.svg" alt="" />
                        </li>
                    ))}
                </ul>

                {cartItems.length > 0 &&(
                    <div >
                        <div className="flex items-center justify-between">
                            <span className="text-gray-500 text-sm ">Order Total</span>
                            <span className="text-2xl font-bold">${cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0).toFixed(2)}</span>
                        </div>
                        <button onClick={confirmOrder} className="w-full cursor-pointer mt-5 bg-amber-800 text-white font-medium py-3 rounded-3xl">Confirm Order</button>
                    </div>
                )}
            </div>
        )}
    </div>
)
}

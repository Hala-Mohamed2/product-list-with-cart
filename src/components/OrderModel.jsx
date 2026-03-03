

export default function OrderModel({cartItems , resetOrder}) {

    const total = cartItems.reduce((acc,item) => acc + item.price * item.quantity , 0)

return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-white w-full max-w-md rounded-lg p-8 max-h-[90vh] overflow-y-auto">
            <img src="./images/icon-order-confirmed.svg" alt="" />
            <h1 className="pt-4 text-3xl font-bold">OrderConfirmed</h1>
            <p className="text-sm text-gray-600">We hope you enjoy your food!</p>
            <div>
                {cartItems.map((item)=>(
                    <div key={item.id} className="flex items-center justify-between border-b py-4">
                        <div className="flex items-center gap-4">
                            <img className="w-12 h-12 rounded" src={item.img} alt="" />
                            <div>
                                <p className="font-bold text-sm truncate w-32">{item.title}</p>
                                <p className="text-red-500 font-bold">{item.quantity}x <span>{item.price}</span></p>
                            </div>
                        </div>
                        <p className="font-bold text-gray-800">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                ))}
            </div>
            <div className="flex justify-between items-center mt-4">
                <p className="text-gray-600">Order Total</p>
                <p className="text-2xl font-bold">${total.toFixed(2)}</p>
            </div>
            <button onClick={resetOrder} className="w-full cursor-pointer bg-amber-800 text-white py-3 rounded-3xl font-semibold mt-6">Start New Order</button>
        </div>
    </div>
)
}

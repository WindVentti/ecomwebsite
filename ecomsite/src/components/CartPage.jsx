import React from "react";

function CartPage({ cartItems, removeFromCart }) {
    const totalPrice = cartItems.reduce(
        (total, item) => total + Number(item.price),
        0
    );

    return (
        <div className="min-h-screen bg-gray-50 py-10 px-6">
            <div className="max-w-5xl mx-auto">

                {/* Title */}
                <h1 className="text-3xl font-bold mb-8 text-gray-800">
                    🛒 Your Cart
                </h1>

                {/* Empty Cart */}
                {cartItems.length === 0 && (
                    <div className="text-center py-20 text-gray-500 text-lg">
                        Your cart is empty.
                    </div>
                )}

                {/* Cart Items */}
                <div className="space-y-6">
                    {cartItems.map((item, index) => (
                        <div
                            key={index}
                            className="flex items-center gap-6 bg-white p-5 rounded-2xl shadow-sm hover:shadow-md transition"
                        >
                            <img
                                src={item.image}
                                alt={item.name}
                                className="w-24 h-24 object-cover rounded-xl"
                            />

                            <div className="flex-1">
                                <h3 className="text-lg font-semibold text-gray-800">
                                    {item.name}
                                </h3>
                                <p className="text-gray-500 mt-1">
                                    ${item.price}
                                </p>
                            </div>

                            <button
                                onClick={() => removeFromCart(index)}
                                className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition"
                            >
                                Remove
                            </button>
                        </div>
                    ))}
                </div>

                {/* Total Section */}
                {cartItems.length > 0 && (
                    <div className="mt-10 bg-white p-6 rounded-2xl shadow-md flex justify-between items-center">
                        <h2 className="text-xl font-semibold">
                            Total: ${totalPrice.toFixed(2)}
                        </h2>

                        <button className="px-6 py-3 bg-black text-white rounded-xl hover:bg-gray-800 transition">
                            Checkout
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

export default CartPage;
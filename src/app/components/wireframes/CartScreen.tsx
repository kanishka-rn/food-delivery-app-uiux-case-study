export default function CartScreen() {
  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 flex items-center gap-3">
        <button className="text-xl">←</button>
        <span className="font-semibold text-gray-900">Cart</span>
      </div>

      {/* Cart Items */}
      <div className="flex-1 overflow-y-auto p-4">
        {/* Restaurant Info */}
        <div className="mb-4 pb-3 border-b border-gray-200">
          <div className="text-sm font-semibold text-gray-900">The Italian Kitchen</div>
          <div className="text-xs text-gray-600">123 Main Street</div>
        </div>

        {/* Items */}
        <div className="space-y-3 mb-4">
          {[
            { name: "Margherita Pizza", price: 12.99, qty: 2 },
            { name: "Pasta Carbonara", price: 13.99, qty: 1 },
          ].map((item, i) => (
            <div key={i} className="border border-gray-300 rounded-lg p-3">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <div className="text-sm font-semibold text-gray-900 mb-1">{item.name}</div>
                  <div className="text-sm font-bold text-gray-900">${item.price}</div>
                </div>
              </div>
              
              {/* Quantity Controls */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 border border-gray-300 rounded px-1">
                  <button className="w-8 h-8 flex items-center justify-center text-gray-700">
                    −
                  </button>
                  <span className="text-sm font-semibold text-gray-900">{item.qty}</span>
                  <button className="w-8 h-8 flex items-center justify-center text-gray-700">
                    +
                  </button>
                </div>
                <button className="text-xs text-red-600 underline">Remove</button>
              </div>
            </div>
          ))}
        </div>

        {/* Add More Items */}
        <button className="w-full border border-gray-300 border-dashed rounded-lg py-3 mb-4 text-sm text-gray-700">
          + Add More Items
        </button>

        {/* Bill Details */}
        <div className="border border-gray-300 rounded-lg p-4 bg-gray-50">
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Bill Details</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Subtotal</span>
              <span className="text-gray-900">$39.97</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Delivery Fee</span>
              <span className="text-gray-900">$5.00</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Taxes</span>
              <span className="text-gray-900">$3.60</span>
            </div>
            <div className="border-t border-gray-300 pt-2 mt-2">
              <div className="flex justify-between">
                <span className="font-bold text-gray-900">Total Amount</span>
                <span className="font-bold text-gray-900">$48.57</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Checkout Button */}
      <div className="p-4 border-t border-gray-300 bg-white">
        <div className="border-2 border-gray-900 rounded-lg px-6 py-3 bg-gray-900 flex items-center justify-between">
          <span className="text-white font-semibold">Proceed to Checkout</span>
          <span className="text-white font-semibold">$48.57</span>
        </div>
      </div>
    </div>
  );
}

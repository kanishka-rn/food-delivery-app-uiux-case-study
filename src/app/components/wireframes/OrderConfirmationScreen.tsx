export default function OrderConfirmationScreen() {
  return (
    <div className="h-full flex flex-col bg-white p-6">
      {/* Success Animation Placeholder */}
      <div className="flex-1 flex flex-col items-center justify-center">
        <div className="w-24 h-24 border-4 border-gray-900 rounded-full flex items-center justify-center mb-6 bg-gray-100">
          <span className="text-4xl">✓</span>
        </div>

        <h2 className="text-xl font-bold text-gray-900 mb-2 text-center">
          Order Confirmed!
        </h2>
        <p className="text-sm text-gray-600 text-center mb-8">
          Your order has been placed successfully
        </p>

        {/* Order Details */}
        <div className="w-full max-w-sm border border-gray-300 rounded-lg p-4 bg-gray-50 mb-6">
          <div className="text-center mb-4">
            <div className="text-xs text-gray-600 mb-1">Order ID</div>
            <div className="text-sm font-bold text-gray-900">#FD123456789</div>
          </div>

          <div className="border-t border-gray-300 pt-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-600">Restaurant</span>
              <span className="text-sm font-semibold text-gray-900">The Italian Kitchen</span>
            </div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-600">Total Amount</span>
              <span className="text-sm font-semibold text-gray-900">$48.57</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Payment Method</span>
              <span className="text-sm font-semibold text-gray-900">UPI</span>
            </div>
          </div>
        </div>

        {/* Estimated Delivery */}
        <div className="w-full max-w-sm text-center mb-8">
          <div className="text-xs text-gray-600 mb-1">Estimated Delivery Time</div>
          <div className="text-lg font-bold text-gray-900">25-30 minutes</div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3">
        <div className="border-2 border-gray-900 rounded-lg px-6 py-3 text-center bg-gray-900">
          <span className="text-white font-semibold">Track Order</span>
        </div>
        
        <button className="w-full border border-gray-300 rounded-lg px-6 py-3 text-center bg-white">
          <span className="text-gray-900 font-semibold">Back to Home</span>
        </button>
      </div>
    </div>
  );
}

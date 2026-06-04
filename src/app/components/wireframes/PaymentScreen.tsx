export default function PaymentScreen() {
  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 flex items-center gap-3">
        <button className="text-xl">←</button>
        <span className="font-semibold text-gray-900">Payment</span>
      </div>

      {/* Payment Methods */}
      <div className="flex-1 overflow-y-auto p-4">
        <p className="text-sm text-gray-600 mb-4">Select payment method</p>

        <div className="space-y-3">
          {/* UPI */}
          <button className="w-full border-2 border-gray-900 rounded-lg p-4 bg-gray-50 text-left">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 border border-gray-400 rounded bg-white flex items-center justify-center">
                  <span className="text-xs">💳</span>
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">UPI</div>
                  <div className="text-xs text-gray-600">PhonePe, Google Pay, etc.</div>
                </div>
              </div>
              <div className="w-5 h-5 border-2 border-gray-900 rounded-full bg-gray-900"></div>
            </div>
          </button>

          {/* Credit Card */}
          <button className="w-full border border-gray-300 rounded-lg p-4 bg-white text-left">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 border border-gray-400 rounded bg-gray-100 flex items-center justify-center">
                  <span className="text-xs">💳</span>
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">Credit Card</div>
                  <div className="text-xs text-gray-600">Visa, Mastercard, Amex</div>
                </div>
              </div>
              <div className="w-5 h-5 border-2 border-gray-400 rounded-full"></div>
            </div>
          </button>

          {/* Debit Card */}
          <button className="w-full border border-gray-300 rounded-lg p-4 bg-white text-left">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 border border-gray-400 rounded bg-gray-100 flex items-center justify-center">
                  <span className="text-xs">💳</span>
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">Debit Card</div>
                  <div className="text-xs text-gray-600">All major banks</div>
                </div>
              </div>
              <div className="w-5 h-5 border-2 border-gray-400 rounded-full"></div>
            </div>
          </button>

          {/* Net Banking */}
          <button className="w-full border border-gray-300 rounded-lg p-4 bg-white text-left">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 border border-gray-400 rounded bg-gray-100 flex items-center justify-center">
                  <span className="text-xs">🏦</span>
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">Net Banking</div>
                  <div className="text-xs text-gray-600">All banks</div>
                </div>
              </div>
              <div className="w-5 h-5 border-2 border-gray-400 rounded-full"></div>
            </div>
          </button>

          {/* Cash on Delivery */}
          <button className="w-full border border-gray-300 rounded-lg p-4 bg-white text-left">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 border border-gray-400 rounded bg-gray-100 flex items-center justify-center">
                  <span className="text-xs">💵</span>
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">Cash on Delivery</div>
                  <div className="text-xs text-gray-600">Pay when you receive</div>
                </div>
              </div>
              <div className="w-5 h-5 border-2 border-gray-400 rounded-full"></div>
            </div>
          </button>
        </div>

        {/* Order Summary */}
        <div className="mt-6 border border-gray-300 rounded-lg p-4 bg-gray-50">
          <h3 className="text-sm font-semibold text-gray-900 mb-2">Order Summary</h3>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-gray-600">Total Amount</span>
            <span className="font-bold text-gray-900">$48.57</span>
          </div>
        </div>
      </div>

      {/* Pay Now Button */}
      <div className="p-4 border-t border-gray-300 bg-white">
        <div className="border-2 border-gray-900 rounded-lg px-6 py-3 bg-gray-900 flex items-center justify-between">
          <span className="text-white font-semibold">Pay Now</span>
          <span className="text-white font-semibold">$48.57</span>
        </div>
      </div>
    </div>
  );
}

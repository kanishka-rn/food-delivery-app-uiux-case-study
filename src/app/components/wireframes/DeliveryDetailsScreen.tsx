export default function DeliveryDetailsScreen() {
  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 flex items-center gap-3">
        <button className="text-xl">←</button>
        <span className="font-semibold text-gray-900">Delivery Details</span>
      </div>

      {/* Form */}
      <div className="flex-1 overflow-y-auto p-4">
        <p className="text-sm text-gray-600 mb-6">Enter delivery information</p>

        <div className="space-y-4">
          {/* Name Field */}
          <div>
            <label className="text-xs text-gray-700 mb-1 block font-semibold">Full Name</label>
            <div className="border border-gray-300 rounded-lg px-4 py-3 bg-gray-50">
              <span className="text-sm text-gray-400">Enter your name</span>
            </div>
          </div>

          {/* Phone Number Field */}
          <div>
            <label className="text-xs text-gray-700 mb-1 block font-semibold">Phone Number</label>
            <div className="border border-gray-300 rounded-lg px-4 py-3 bg-gray-50">
              <span className="text-sm text-gray-400">Enter phone number</span>
            </div>
          </div>

          {/* Address Field */}
          <div>
            <label className="text-xs text-gray-700 mb-1 block font-semibold">Delivery Address</label>
            <div className="border border-gray-300 rounded-lg px-4 py-3 bg-gray-50 h-24">
              <span className="text-sm text-gray-400">Enter complete address</span>
            </div>
          </div>

          {/* Landmark Field */}
          <div>
            <label className="text-xs text-gray-700 mb-1 block font-semibold">Landmark (Optional)</label>
            <div className="border border-gray-300 rounded-lg px-4 py-3 bg-gray-50">
              <span className="text-sm text-gray-400">Nearby landmark</span>
            </div>
          </div>

          {/* Save Address */}
          <div className="flex items-center gap-2 pt-2">
            <div className="w-5 h-5 border-2 border-gray-400 rounded"></div>
            <span className="text-sm text-gray-700">Save this address for future orders</span>
          </div>

          {/* Address Type */}
          <div className="pt-4">
            <label className="text-xs text-gray-700 mb-2 block font-semibold">Address Type</label>
            <div className="flex gap-3">
              <button className="flex-1 border-2 border-gray-900 rounded-lg py-2 bg-gray-900 text-white text-sm font-semibold">
                Home
              </button>
              <button className="flex-1 border border-gray-300 rounded-lg py-2 bg-white text-gray-700 text-sm">
                Work
              </button>
              <button className="flex-1 border border-gray-300 rounded-lg py-2 bg-white text-gray-700 text-sm">
                Other
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Continue Button */}
      <div className="p-4 border-t border-gray-300 bg-white">
        <div className="border-2 border-gray-900 rounded-lg px-6 py-3 text-center bg-gray-900">
          <span className="text-white font-semibold">Continue to Payment</span>
        </div>
      </div>
    </div>
  );
}

export default function OrderTrackingScreen() {
  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 flex items-center gap-3">
        <button className="text-xl">←</button>
        <span className="font-semibold text-gray-900">Track Order</span>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {/* Map Placeholder */}
        <div className="h-64 bg-gray-200 border-b-2 border-gray-300 flex items-center justify-center">
          <div className="text-center">
            <span className="text-gray-400">Live Tracking Map</span>
            <div className="text-xs text-gray-400 mt-1">Delivery partner location</div>
          </div>
        </div>

        {/* Order Info */}
        <div className="p-4">
          <div className="mb-4">
            <div className="text-xs text-gray-600 mb-1">Order ID: #FD123456789</div>
            <div className="text-sm font-semibold text-gray-900 mb-1">The Italian Kitchen</div>
            <div className="text-xs text-gray-600">Arriving in 15-20 minutes</div>
          </div>

          {/* Order Status Timeline */}
          <div className="space-y-4">
            {/* Order Confirmed */}
            <div className="flex gap-3">
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 bg-gray-900 border-2 border-gray-900 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">✓</span>
                </div>
                <div className="w-0.5 h-12 bg-gray-900"></div>
              </div>
              <div className="flex-1 pt-1">
                <div className="text-sm font-semibold text-gray-900">Order Confirmed</div>
                <div className="text-xs text-gray-600">2:30 PM</div>
              </div>
            </div>

            {/* Preparing Food */}
            <div className="flex gap-3">
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 bg-gray-900 border-2 border-gray-900 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">✓</span>
                </div>
                <div className="w-0.5 h-12 bg-gray-900"></div>
              </div>
              <div className="flex-1 pt-1">
                <div className="text-sm font-semibold text-gray-900">Preparing Food</div>
                <div className="text-xs text-gray-600">2:35 PM</div>
              </div>
            </div>

            {/* Out for Delivery */}
            <div className="flex gap-3">
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 bg-gray-900 border-2 border-gray-900 rounded-full flex items-center justify-center relative">
                  <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
                </div>
                <div className="w-0.5 h-12 bg-gray-300 border-dashed"></div>
              </div>
              <div className="flex-1 pt-1">
                <div className="text-sm font-semibold text-gray-900">Out for Delivery</div>
                <div className="text-xs text-gray-600">In progress...</div>
              </div>
            </div>

            {/* Delivered */}
            <div className="flex gap-3">
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 bg-white border-2 border-gray-300 rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
                </div>
              </div>
              <div className="flex-1 pt-1">
                <div className="text-sm font-semibold text-gray-400">Delivered</div>
                <div className="text-xs text-gray-400">Pending</div>
              </div>
            </div>
          </div>

          {/* Delivery Partner Info */}
          <div className="mt-6 border border-gray-300 rounded-lg p-4 bg-gray-50">
            <div className="flex items-center justify-between mb-3">
              <div className="text-xs text-gray-600">Delivery Partner</div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 border border-gray-400 rounded-full flex items-center justify-center bg-white">
                <span className="text-xs text-gray-400">IMG</span>
              </div>
              <div className="flex-1">
                <div className="text-sm font-semibold text-gray-900">John Driver</div>
                <div className="text-xs text-gray-600">⭐ 4.8 (250 deliveries)</div>
              </div>
              <button className="w-10 h-10 border border-gray-400 rounded-full flex items-center justify-center bg-white">
                <span className="text-lg">📞</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

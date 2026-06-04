export default function RestaurantDetailsScreen() {
  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header with Back Button */}
      <div className="p-4 border-b border-gray-200 flex items-center gap-3">
        <button className="text-xl">←</button>
        <span className="font-semibold text-gray-900">Restaurant Details</span>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto">
        {/* Restaurant Banner */}
        <div className="h-48 bg-gray-200 border-b-2 border-gray-300 flex items-center justify-center">
          <span className="text-gray-400">Restaurant Banner Image</span>
        </div>

        {/* Restaurant Info */}
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-2">The Italian Kitchen</h2>
          
          <div className="flex items-center gap-4 mb-3">
            <div className="flex items-center gap-1">
              <span className="text-sm">⭐</span>
              <span className="text-sm font-semibold text-gray-900">4.5</span>
              <span className="text-sm text-gray-600">(500+ ratings)</span>
            </div>
          </div>

          <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
            <div className="flex items-center gap-1">
              <span>🕒</span>
              <span>25-30 min</span>
            </div>
            <div className="flex items-center gap-1">
              <span>🚚</span>
              <span>$5 delivery</span>
            </div>
          </div>

          <div className="flex gap-2 text-xs text-gray-600">
            <span className="px-2 py-1 bg-gray-100 border border-gray-300 rounded">Italian</span>
            <span className="px-2 py-1 bg-gray-100 border border-gray-300 rounded">Pizza</span>
            <span className="px-2 py-1 bg-gray-100 border border-gray-300 rounded">Pasta</span>
          </div>
        </div>

        {/* Popular Dishes */}
        <div className="p-4">
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Popular Dishes</h3>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex-shrink-0 w-32">
                <div className="aspect-square border border-gray-300 rounded-lg bg-gray-100 flex items-center justify-center mb-2">
                  <span className="text-xs text-gray-400">Dish</span>
                </div>
                <div className="text-xs font-semibold text-gray-900">Dish Name</div>
                <div className="text-xs text-gray-600">$12.99</div>
              </div>
            ))}
          </div>
        </div>

        {/* About */}
        <div className="p-4 border-t border-gray-200">
          <h3 className="text-sm font-semibold text-gray-900 mb-2">About</h3>
          <p className="text-xs text-gray-600 leading-relaxed">
            Authentic Italian cuisine with fresh ingredients. We specialize in traditional
            pizzas and homemade pasta dishes.
          </p>
        </div>

        {/* Location */}
        <div className="p-4 border-t border-gray-200">
          <h3 className="text-sm font-semibold text-gray-900 mb-2">Location</h3>
          <div className="text-xs text-gray-600">123 Main Street, Downtown</div>
        </div>
      </div>

      {/* View Menu Button (Fixed) */}
      <div className="p-4 border-t border-gray-300 bg-white">
        <div className="border-2 border-gray-900 rounded-lg px-6 py-3 text-center bg-gray-900">
          <span className="text-white font-semibold">View Full Menu</span>
        </div>
      </div>
    </div>
  );
}

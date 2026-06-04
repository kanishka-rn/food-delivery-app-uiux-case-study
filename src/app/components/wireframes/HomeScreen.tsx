export default function HomeScreen() {
  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="text-xs text-gray-600">Deliver to</div>
            <div className="text-sm font-semibold text-gray-900">Home - 123 Main St</div>
          </div>
          <div className="w-8 h-8 border border-gray-400 rounded-full flex items-center justify-center">
            <span className="text-xs text-gray-500">👤</span>
          </div>
        </div>

        {/* Search Bar */}
        <div className="border border-gray-300 rounded-lg px-4 py-3 bg-gray-50 flex items-center gap-2">
          <span className="text-gray-400">🔍</span>
          <span className="text-sm text-gray-400">Search restaurants or dishes</span>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto">
        {/* Categories */}
        <div className="p-4 border-b border-gray-200">
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Categories</h3>
          <div className="flex gap-3 overflow-x-auto">
            {["Pizza", "Burger", "Sushi", "Indian", "Chinese"].map((cat, i) => (
              <div key={i} className="flex-shrink-0">
                <div className="w-16 h-16 border border-gray-300 rounded-lg flex items-center justify-center bg-gray-100 mb-1">
                  <span className="text-xs text-gray-400">🍕</span>
                </div>
                <div className="text-xs text-gray-700 text-center">{cat}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Popular Restaurants */}
        <div className="p-4 border-b border-gray-200">
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Popular Restaurants</h3>
          <div className="space-y-3">
            {[1, 2].map((i) => (
              <div key={i} className="border border-gray-300 rounded-lg overflow-hidden">
                {/* Image Placeholder */}
                <div className="h-32 bg-gray-200 border-b border-gray-300 flex items-center justify-center">
                  <span className="text-sm text-gray-400">Restaurant Image</span>
                </div>
                {/* Info */}
                <div className="p-3">
                  <div className="font-semibold text-gray-900 mb-1">Restaurant Name</div>
                  <div className="flex items-center gap-2 text-xs text-gray-600 mb-1">
                    <span>⭐ 4.5</span>
                    <span>•</span>
                    <span>25-30 min</span>
                    <span>•</span>
                    <span>$5 delivery</span>
                  </div>
                  <div className="text-xs text-gray-500">Italian, Pizza, Pasta</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recommended */}
        <div className="p-4">
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Recommended For You</h3>
          <div className="space-y-3">
            {[1, 2].map((i) => (
              <div key={i} className="flex gap-3 border border-gray-300 rounded-lg p-2">
                <div className="w-20 h-20 border border-gray-300 rounded bg-gray-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-xs text-gray-400">IMG</span>
                </div>
                <div className="flex-1">
                  <div className="text-sm font-semibold text-gray-900">Restaurant Name</div>
                  <div className="text-xs text-gray-600 mb-1">⭐ 4.3 • 30 min</div>
                  <div className="text-xs text-gray-500">Asian, Chinese</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="border-t border-gray-300 bg-white">
        <div className="flex justify-around py-2">
          {[
            { icon: "🏠", label: "Home" },
            { icon: "❤️", label: "Favorites" },
            { icon: "🎫", label: "Offers" },
            { icon: "👤", label: "Profile" },
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center px-4 py-2">
              <span className="text-lg mb-1">{item.icon}</span>
              <span className={`text-xs ${i === 0 ? "text-gray-900 font-semibold" : "text-gray-500"}`}>
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

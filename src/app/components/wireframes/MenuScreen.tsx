export default function MenuScreen() {
  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center gap-3 mb-3">
          <button className="text-xl">←</button>
          <div className="flex-1">
            <div className="font-semibold text-gray-900">The Italian Kitchen</div>
            <div className="text-xs text-gray-600">Menu</div>
          </div>
          <div className="w-8 h-8 border border-gray-400 rounded-full flex items-center justify-center">
            <span className="text-xs">❤️</span>
          </div>
        </div>

        {/* Search */}
        <div className="border border-gray-300 rounded-lg px-3 py-2 bg-gray-50 flex items-center gap-2">
          <span className="text-gray-400 text-sm">🔍</span>
          <span className="text-sm text-gray-400">Search menu</span>
        </div>
      </div>

      {/* Categories Tabs */}
      <div className="border-b border-gray-200 px-4 py-2">
        <div className="flex gap-4 overflow-x-auto">
          {["All", "Pizza", "Pasta", "Salads", "Drinks"].map((cat, i) => (
            <button
              key={i}
              className={`px-3 py-2 text-xs whitespace-nowrap rounded ${
                i === 0
                  ? "bg-gray-900 text-white"
                  : "bg-gray-100 text-gray-700 border border-gray-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Items */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="space-y-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="border border-gray-300 rounded-lg overflow-hidden">
              <div className="flex gap-3 p-3">
                {/* Food Image */}
                <div className="w-24 h-24 border border-gray-300 rounded bg-gray-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-xs text-gray-400">Food</span>
                </div>
                
                {/* Food Info */}
                <div className="flex-1">
                  <h4 className="text-sm font-semibold text-gray-900 mb-1">Margherita Pizza</h4>
                  <p className="text-xs text-gray-600 mb-2 line-clamp-2">
                    Fresh tomatoes, mozzarella, basil, olive oil
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-gray-900">$12.99</span>
                    {/* Add Button */}
                    <button className="w-8 h-8 border-2 border-gray-900 rounded flex items-center justify-center bg-white">
                      <span className="text-lg font-bold text-gray-900">+</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* View Cart Button (Fixed) */}
      <div className="p-4 border-t border-gray-300 bg-white">
        <div className="border-2 border-gray-900 rounded-lg px-6 py-3 bg-gray-900 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-white rounded flex items-center justify-center">
              <span className="text-xs font-bold text-gray-900">3</span>
            </div>
            <span className="text-white font-semibold">View Cart</span>
          </div>
          <span className="text-white font-semibold">$38.97</span>
        </div>
      </div>
    </div>
  );
}

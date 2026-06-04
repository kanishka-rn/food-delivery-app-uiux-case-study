import { MobileFrame } from '../MobileFrame';
import { Search, Home, ShoppingBag, Heart, User } from 'lucide-react';

export function HomeScreen() {
  const categories = ['Pizza', 'Burger', 'Chinese', 'Indian', 'Dessert'];
  const restaurants = [
    { name: 'Pizza Palace', rating: '4.5', time: '30-40 min' },
    { name: 'Burger House', rating: '4.2', time: '25-35 min' },
    { name: 'Dragon Kitchen', rating: '4.7', time: '35-45 min' },
  ];

  return (
    <MobileFrame title="05. Home Screen">
      <div className="h-full flex flex-col bg-white">
        {/* Header */}
        <div className="px-6 py-4 border-b border-neutral-200">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-neutral-600">Deliver to</p>
              <p className="font-semibold text-neutral-900">Home - 123 Main St</p>
            </div>
            <div className="w-10 h-10 bg-neutral-300 rounded-full"></div>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
            <input
              type="text"
              placeholder="Search for restaurants or food"
              className="w-full border-2 border-neutral-300 rounded-lg pl-11 pr-4 py-3 text-sm"
            />
          </div>
        </div>

        {/* Content - Scrollable */}
        <div className="flex-1 overflow-y-auto">
          {/* Categories */}
          <div className="px-6 py-6">
            <h3 className="font-semibold text-neutral-900 mb-4">Categories</h3>
            <div className="flex gap-3 overflow-x-auto pb-2">
              {categories.map((category) => (
                <div key={category} className="flex-shrink-0">
                  <div className="w-20 h-20 border-2 border-neutral-300 rounded-lg flex items-center justify-center mb-2">
                    <div className="w-10 h-10 bg-neutral-200 rounded"></div>
                  </div>
                  <p className="text-xs text-center text-neutral-700">{category}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Popular Restaurants */}
          <div className="px-6 py-4 bg-neutral-50">
            <h3 className="font-semibold text-neutral-900 mb-4">Popular Restaurants</h3>
            <div className="space-y-3">
              {restaurants.map((restaurant, index) => (
                <div key={index} className="bg-white border-2 border-neutral-300 rounded-lg p-4">
                  <div className="flex gap-3">
                    <div className="w-24 h-24 bg-neutral-200 rounded-lg flex-shrink-0"></div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-neutral-900 mb-1">{restaurant.name}</h4>
                      <div className="flex items-center gap-2 text-sm text-neutral-600 mb-1">
                        <span>★ {restaurant.rating}</span>
                        <span>•</span>
                        <span>{restaurant.time}</span>
                      </div>
                      <p className="text-xs text-neutral-500">Pizza, Italian, Fast Food</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recommended */}
          <div className="px-6 py-6">
            <h3 className="font-semibold text-neutral-900 mb-4">Recommended for You</h3>
            <div className="space-y-3">
              {restaurants.slice(0, 2).map((restaurant, index) => (
                <div key={index} className="bg-white border-2 border-neutral-300 rounded-lg p-4">
                  <div className="flex gap-3">
                    <div className="w-24 h-24 bg-neutral-200 rounded-lg flex-shrink-0"></div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-neutral-900 mb-1">{restaurant.name}</h4>
                      <div className="flex items-center gap-2 text-sm text-neutral-600 mb-1">
                        <span>★ {restaurant.rating}</span>
                        <span>•</span>
                        <span>{restaurant.time}</span>
                      </div>
                      <p className="text-xs text-neutral-500">Recommended</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="border-t-2 border-neutral-300 px-6 py-3 bg-white">
          <div className="flex justify-around">
            <button className="flex flex-col items-center gap-1">
              <Home className="w-6 h-6 text-neutral-900" />
              <span className="text-xs font-medium text-neutral-900">Home</span>
            </button>
            <button className="flex flex-col items-center gap-1">
              <ShoppingBag className="w-6 h-6 text-neutral-400" />
              <span className="text-xs text-neutral-400">Orders</span>
            </button>
            <button className="flex flex-col items-center gap-1">
              <Heart className="w-6 h-6 text-neutral-400" />
              <span className="text-xs text-neutral-400">Favorites</span>
            </button>
            <button className="flex flex-col items-center gap-1">
              <User className="w-6 h-6 text-neutral-400" />
              <span className="text-xs text-neutral-400">Profile</span>
            </button>
          </div>
        </div>
      </div>
    </MobileFrame>
  );
}

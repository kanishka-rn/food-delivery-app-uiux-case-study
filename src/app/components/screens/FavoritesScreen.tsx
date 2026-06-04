import { MobileFrame } from '../MobileFrame';
import { Button } from '../ui/button';
import { ArrowLeft, Heart, Star } from 'lucide-react';

export function FavoritesScreen() {
  const favoriteRestaurants = [
    { name: 'Pizza Palace', rating: '4.5', time: '30-40 min', cuisine: 'Pizza, Italian' },
    { name: 'Burger House', rating: '4.2', time: '25-35 min', cuisine: 'Burgers, Fast Food' },
  ];

  const favoriteDishes = [
    { name: 'Margherita Pizza', restaurant: 'Pizza Palace', price: '$12.99' },
    { name: 'Cheese Burger', restaurant: 'Burger House', price: '$8.99' },
    { name: 'Fried Rice', restaurant: 'Dragon Kitchen', price: '$10.99' },
  ];

  return (
    <MobileFrame title="14. Favorites Screen">
      <div className="h-full flex flex-col bg-white">
        {/* Header */}
        <div className="px-6 py-4 border-b border-neutral-200">
          <div className="flex items-center gap-3">
            <button>
              <ArrowLeft className="w-6 h-6 text-neutral-900" />
            </button>
            <h2 className="text-xl font-bold text-neutral-900">Favorites</h2>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-neutral-200">
          <button className="flex-1 px-4 py-3 border-b-2 border-neutral-900 font-semibold text-neutral-900">
            Restaurants
          </button>
          <button className="flex-1 px-4 py-3 text-neutral-600">
            Dishes
          </button>
        </div>

        {/* Content - Scrollable */}
        <div className="flex-1 overflow-y-auto">
          {/* Favorite Restaurants */}
          <div className="px-6 py-6">
            <div className="space-y-4">
              {favoriteRestaurants.map((restaurant, index) => (
                <div
                  key={index}
                  className="border-2 border-neutral-300 rounded-lg p-4 hover:border-neutral-900 cursor-pointer transition-colors"
                >
                  <div className="flex gap-3">
                    <div className="w-24 h-24 bg-neutral-200 rounded-lg flex-shrink-0"></div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-semibold text-neutral-900">
                          {restaurant.name}
                        </h4>
                        <Heart className="w-5 h-5 fill-neutral-900 text-neutral-900" />
                      </div>
                      <div className="flex items-center gap-2 text-sm text-neutral-600 mb-2">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-neutral-900 text-neutral-900" />
                          <span>{restaurant.rating}</span>
                        </div>
                        <span>•</span>
                        <span>{restaurant.time}</span>
                      </div>
                      <p className="text-xs text-neutral-500 mb-3">
                        {restaurant.cuisine}
                      </p>
                      <Button
                        size="sm"
                        className="bg-neutral-900 text-white hover:bg-neutral-800"
                      >
                        Order Now
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Favorite Dishes Section */}
          <div className="px-6 py-4 bg-neutral-50 border-t border-neutral-200">
            <h3 className="font-semibold text-neutral-900 mb-4">Favorite Dishes</h3>
            <div className="space-y-3">
              {favoriteDishes.map((dish, index) => (
                <div
                  key={index}
                  className="bg-white border-2 border-neutral-300 rounded-lg p-4"
                >
                  <div className="flex gap-3">
                    <div className="w-20 h-20 bg-neutral-200 rounded-lg flex-shrink-0"></div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-1">
                        <div>
                          <h5 className="font-semibold text-neutral-900 mb-1">
                            {dish.name}
                          </h5>
                          <p className="text-xs text-neutral-600 mb-2">
                            {dish.restaurant}
                          </p>
                        </div>
                        <Heart className="w-5 h-5 fill-neutral-900 text-neutral-900 flex-shrink-0 ml-2" />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-neutral-900">
                          {dish.price}
                        </span>
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-2 border-neutral-300"
                        >
                          Add to Cart
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </MobileFrame>
  );
}

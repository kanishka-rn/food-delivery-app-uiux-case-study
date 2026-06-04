import { MobileFrame } from '../MobileFrame';
import { Button } from '../ui/button';
import { ArrowLeft, Heart, Star } from 'lucide-react';

export function RestaurantDetailsScreen() {
  const popularDishes = [
    { name: 'Margherita Pizza', price: '$12.99' },
    { name: 'Pepperoni Pizza', price: '$14.99' },
    { name: 'Veggie Supreme', price: '$13.99' },
  ];

  return (
    <MobileFrame title="06. Restaurant Details Screen">
      <div className="h-full flex flex-col bg-white">
        {/* Header with Back Button */}
        <div className="absolute top-7 left-4 right-4 z-10 flex items-center justify-between">
          <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg">
            <ArrowLeft className="w-5 h-5 text-neutral-900" />
          </button>
          <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg">
            <Heart className="w-5 h-5 text-neutral-900" />
          </button>
        </div>

        {/* Restaurant Banner */}
        <div className="w-full h-48 bg-neutral-200 flex items-center justify-center">
          <p className="text-neutral-500">Restaurant Banner</p>
        </div>

        {/* Content - Scrollable */}
        <div className="flex-1 overflow-y-auto">
          {/* Restaurant Info */}
          <div className="px-6 py-6 border-b border-neutral-200">
            <h2 className="text-2xl font-bold text-neutral-900 mb-3">Pizza Palace</h2>
            
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-neutral-900 text-neutral-900" />
                <span className="font-semibold">4.5</span>
                <span className="text-sm text-neutral-600">(200+ ratings)</span>
              </div>
              <div className="w-1 h-1 bg-neutral-400 rounded-full"></div>
              <span className="text-sm text-neutral-600">30-40 min</span>
            </div>

            <p className="text-sm text-neutral-600 mb-4">
              Pizza, Italian, Fast Food • $10-$25
            </p>

            <div className="flex gap-2">
              <div className="flex-1 border border-neutral-300 rounded-lg px-3 py-2 text-center">
                <p className="text-xs text-neutral-600">Free Delivery</p>
              </div>
              <div className="flex-1 border border-neutral-300 rounded-lg px-3 py-2 text-center">
                <p className="text-xs text-neutral-600">20% Off</p>
              </div>
            </div>
          </div>

          {/* Popular Dishes */}
          <div className="px-6 py-6">
            <h3 className="font-semibold text-neutral-900 mb-4">Popular Dishes</h3>
            <div className="grid grid-cols-2 gap-3">
              {popularDishes.map((dish, index) => (
                <div key={index} className="border-2 border-neutral-300 rounded-lg overflow-hidden">
                  <div className="w-full h-32 bg-neutral-200 flex items-center justify-center">
                    <p className="text-xs text-neutral-500">Food Image</p>
                  </div>
                  <div className="p-3">
                    <p className="font-semibold text-sm text-neutral-900 mb-1">{dish.name}</p>
                    <p className="text-sm text-neutral-600">{dish.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* About */}
          <div className="px-6 py-6 border-t border-neutral-200">
            <h3 className="font-semibold text-neutral-900 mb-3">About</h3>
            <p className="text-sm text-neutral-600">
              Authentic Italian pizza made with fresh ingredients. We serve the best pizza in town with a variety of toppings to choose from.
            </p>
          </div>
        </div>

        {/* View Menu Button */}
        <div className="border-t-2 border-neutral-300 px-6 py-4 bg-white">
          <Button className="w-full bg-neutral-900 text-white hover:bg-neutral-800 py-6">
            View Full Menu
          </Button>
        </div>
      </div>
    </MobileFrame>
  );
}

import { MobileFrame } from '../MobileFrame';
import { Button } from '../ui/button';
import { ArrowLeft, Search, ShoppingCart } from 'lucide-react';

export function MenuScreen() {
  const menuItems = [
    { name: 'Margherita Pizza', desc: 'Tomato, mozzarella, basil', price: '$12.99' },
    { name: 'Pepperoni Pizza', desc: 'Pepperoni, cheese, tomato sauce', price: '$14.99' },
    { name: 'Veggie Supreme', desc: 'Mixed vegetables, cheese', price: '$13.99' },
    { name: 'BBQ Chicken Pizza', desc: 'Chicken, BBQ sauce, onions', price: '$15.99' },
    { name: 'Hawaiian Pizza', desc: 'Ham, pineapple, cheese', price: '$13.99' },
  ];

  return (
    <MobileFrame title="07. Menu Screen">
      <div className="h-full flex flex-col bg-white">
        {/* Header */}
        <div className="px-6 py-4 border-b border-neutral-200">
          <div className="flex items-center gap-3 mb-4">
            <button>
              <ArrowLeft className="w-6 h-6 text-neutral-900" />
            </button>
            <div className="flex-1">
              <h2 className="font-bold text-neutral-900">Pizza Palace</h2>
              <p className="text-sm text-neutral-600">Menu</p>
            </div>
            <button className="relative">
              <ShoppingCart className="w-6 h-6 text-neutral-900" />
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-neutral-900 text-white rounded-full flex items-center justify-center text-xs">
                3
              </div>
            </button>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
            <input
              type="text"
              placeholder="Search menu items"
              className="w-full border-2 border-neutral-300 rounded-lg pl-11 pr-4 py-3 text-sm"
            />
          </div>
        </div>

        {/* Categories Tabs */}
        <div className="flex gap-2 px-6 py-3 border-b border-neutral-200 overflow-x-auto">
          <button className="px-4 py-2 bg-neutral-900 text-white rounded-full text-sm whitespace-nowrap">
            All Items
          </button>
          <button className="px-4 py-2 bg-neutral-100 text-neutral-700 rounded-full text-sm whitespace-nowrap">
            Pizza
          </button>
          <button className="px-4 py-2 bg-neutral-100 text-neutral-700 rounded-full text-sm whitespace-nowrap">
            Sides
          </button>
          <button className="px-4 py-2 bg-neutral-100 text-neutral-700 rounded-full text-sm whitespace-nowrap">
            Drinks
          </button>
        </div>

        {/* Menu Items - Scrollable */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          <div className="space-y-4">
            {menuItems.map((item, index) => (
              <div key={index} className="border-2 border-neutral-300 rounded-lg p-4">
                <div className="flex gap-4">
                  {/* Item Info */}
                  <div className="flex-1">
                    <h4 className="font-semibold text-neutral-900 mb-1">{item.name}</h4>
                    <p className="text-sm text-neutral-600 mb-3">{item.desc}</p>
                    <p className="font-semibold text-neutral-900">{item.price}</p>
                  </div>

                  {/* Image */}
                  <div className="w-24 h-24 bg-neutral-200 rounded-lg flex-shrink-0 flex items-center justify-center relative">
                    <p className="text-xs text-neutral-500">Image</p>
                    <button className="absolute -bottom-2 -right-2 w-8 h-8 bg-neutral-900 text-white rounded-full flex items-center justify-center text-xl">
                      +
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* View Cart Button */}
        <div className="border-t-2 border-neutral-300 px-6 py-4 bg-white">
          <Button className="w-full bg-neutral-900 text-white hover:bg-neutral-800 py-6 flex items-center justify-between">
            <span>View Cart</span>
            <span>3 items • $41.97</span>
          </Button>
        </div>
      </div>
    </MobileFrame>
  );
}

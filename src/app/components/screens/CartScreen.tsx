import { MobileFrame } from '../MobileFrame';
import { Button } from '../ui/button';
import { ArrowLeft, Minus, Plus, Trash2 } from 'lucide-react';

export function CartScreen() {
  const cartItems = [
    { name: 'Margherita Pizza', price: 12.99, qty: 1 },
    { name: 'Pepperoni Pizza', price: 14.99, qty: 1 },
    { name: 'Veggie Supreme', price: 13.99, qty: 1 },
  ];

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const deliveryFee = 2.99;
  const total = subtotal + deliveryFee;

  return (
    <MobileFrame title="08. Cart Screen">
      <div className="h-full flex flex-col bg-white">
        {/* Header */}
        <div className="px-6 py-4 border-b border-neutral-200">
          <div className="flex items-center gap-3">
            <button>
              <ArrowLeft className="w-6 h-6 text-neutral-900" />
            </button>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-neutral-900">My Cart</h2>
              <p className="text-sm text-neutral-600">Pizza Palace</p>
            </div>
          </div>
        </div>

        {/* Cart Items - Scrollable */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          <div className="space-y-4">
            {cartItems.map((item, index) => (
              <div key={index} className="border-2 border-neutral-300 rounded-lg p-4">
                <div className="flex gap-4">
                  {/* Image */}
                  <div className="w-20 h-20 bg-neutral-200 rounded-lg flex-shrink-0"></div>

                  {/* Item Details */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold text-neutral-900">{item.name}</h4>
                      <button className="text-neutral-400 hover:text-neutral-900">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    
                    <p className="text-sm font-semibold text-neutral-900 mb-3">
                      ${item.price.toFixed(2)}
                    </p>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-3">
                      <button className="w-8 h-8 border-2 border-neutral-300 rounded-lg flex items-center justify-center hover:border-neutral-900">
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="font-semibold text-neutral-900 w-8 text-center">
                        {item.qty}
                      </span>
                      <button className="w-8 h-8 bg-neutral-900 text-white rounded-lg flex items-center justify-center">
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Add More Items */}
          <button className="w-full border-2 border-dashed border-neutral-300 rounded-lg py-4 mt-4 text-neutral-600 hover:border-neutral-900 hover:text-neutral-900">
            + Add More Items
          </button>
        </div>

        {/* Bill Details */}
        <div className="border-t-2 border-neutral-300 px-6 py-4 bg-neutral-50">
          <h3 className="font-semibold text-neutral-900 mb-4">Bill Details</h3>
          
          <div className="space-y-3 mb-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-neutral-600">Subtotal</span>
              <span className="font-semibold text-neutral-900">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-neutral-600">Delivery Fee</span>
              <span className="font-semibold text-neutral-900">${deliveryFee.toFixed(2)}</span>
            </div>
            <div className="h-px bg-neutral-300"></div>
            <div className="flex items-center justify-between">
              <span className="font-semibold text-neutral-900">Total</span>
              <span className="text-lg font-bold text-neutral-900">${total.toFixed(2)}</span>
            </div>
          </div>

          <Button className="w-full bg-neutral-900 text-white hover:bg-neutral-800 py-6">
            Proceed to Checkout
          </Button>
        </div>
      </div>
    </MobileFrame>
  );
}

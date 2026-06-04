import { MobileFrame } from '../MobileFrame';
import { Button } from '../ui/button';
import { CheckCircle2 } from 'lucide-react';

export function OrderConfirmationScreen() {
  return (
    <MobileFrame title="11. Order Confirmation Screen">
      <div className="h-full flex flex-col items-center justify-center px-8 bg-white">
        {/* Success Icon */}
        <div className="mb-6">
          <CheckCircle2 className="w-24 h-24 text-neutral-900" strokeWidth={1.5} />
        </div>

        {/* Success Message */}
        <h2 className="text-2xl font-bold text-neutral-900 mb-2 text-center">
          Order Placed Successfully!
        </h2>
        <p className="text-neutral-600 text-center mb-8">
          Your order has been confirmed and will be delivered soon
        </p>

        {/* Order Details */}
        <div className="w-full bg-neutral-50 border-2 border-neutral-300 rounded-lg p-6 mb-8">
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-4 border-b border-neutral-200">
              <span className="text-sm text-neutral-600">Order ID</span>
              <span className="font-semibold text-neutral-900">#FD12345678</span>
            </div>
            
            <div className="flex items-center justify-between pb-4 border-b border-neutral-200">
              <span className="text-sm text-neutral-600">Restaurant</span>
              <span className="font-semibold text-neutral-900">Pizza Palace</span>
            </div>
            
            <div className="flex items-center justify-between pb-4 border-b border-neutral-200">
              <span className="text-sm text-neutral-600">Total Amount</span>
              <span className="font-semibold text-neutral-900">$44.96</span>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm text-neutral-600">Estimated Delivery</span>
              <span className="font-semibold text-neutral-900">30-40 min</span>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="w-full space-y-3">
          <Button className="w-full bg-neutral-900 text-white hover:bg-neutral-800 py-6">
            Track Order
          </Button>
          <Button variant="outline" className="w-full border-2 border-neutral-300 py-6">
            Back to Home
          </Button>
        </div>
      </div>
    </MobileFrame>
  );
}

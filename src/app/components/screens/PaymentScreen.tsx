import { MobileFrame } from '../MobileFrame';
import { Button } from '../ui/button';
import { ArrowLeft, CreditCard, Smartphone, Building2, Wallet, Banknote } from 'lucide-react';

export function PaymentScreen() {
  const paymentMethods = [
    { icon: Smartphone, name: 'UPI', desc: 'Google Pay, PhonePe, Paytm' },
    { icon: CreditCard, name: 'Credit Card', desc: 'Visa, Mastercard, Amex' },
    { icon: CreditCard, name: 'Debit Card', desc: 'Visa, Mastercard, RuPay' },
    { icon: Building2, name: 'Net Banking', desc: 'All major banks' },
    { icon: Banknote, name: 'Cash on Delivery', desc: 'Pay when you receive' },
  ];

  return (
    <MobileFrame title="10. Payment Screen">
      <div className="h-full flex flex-col bg-white">
        {/* Header */}
        <div className="px-6 py-4 border-b border-neutral-200">
          <div className="flex items-center gap-3">
            <button>
              <ArrowLeft className="w-6 h-6 text-neutral-900" />
            </button>
            <h2 className="text-xl font-bold text-neutral-900">Payment</h2>
          </div>
        </div>

        {/* Order Summary */}
        <div className="px-6 py-4 bg-neutral-50 border-b border-neutral-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600 mb-1">Total Amount</p>
              <p className="text-2xl font-bold text-neutral-900">$44.96</p>
            </div>
            <Wallet className="w-8 h-8 text-neutral-400" />
          </div>
        </div>

        {/* Payment Methods - Scrollable */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          <h3 className="font-semibold text-neutral-900 mb-4">Select Payment Method</h3>
          
          <div className="space-y-3">
            {paymentMethods.map((method, index) => {
              const Icon = method.icon;
              return (
                <button
                  key={index}
                  className="w-full border-2 border-neutral-300 rounded-lg p-4 hover:border-neutral-900 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-neutral-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-neutral-900" />
                    </div>
                    <div className="flex-1 text-left">
                      <p className="font-semibold text-neutral-900">{method.name}</p>
                      <p className="text-sm text-neutral-600">{method.desc}</p>
                    </div>
                    <div className="w-5 h-5 border-2 border-neutral-300 rounded-full"></div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Apply Coupon */}
          <div className="mt-6 border-2 border-dashed border-neutral-300 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-neutral-900 mb-1">Have a coupon?</p>
                <p className="text-sm text-neutral-600">Apply coupon for discount</p>
              </div>
              <button className="px-4 py-2 bg-neutral-100 text-neutral-900 rounded-lg text-sm font-medium">
                Apply
              </button>
            </div>
          </div>
        </div>

        {/* Pay Now Button */}
        <div className="border-t-2 border-neutral-300 px-6 py-4 bg-white">
          <div className="flex items-center justify-between mb-3 text-sm">
            <span className="text-neutral-600">You'll pay</span>
            <span className="text-lg font-bold text-neutral-900">$44.96</span>
          </div>
          <Button className="w-full bg-neutral-900 text-white hover:bg-neutral-800 py-6">
            Pay Now
          </Button>
        </div>
      </div>
    </MobileFrame>
  );
}

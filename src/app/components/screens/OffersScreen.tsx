import { MobileFrame } from '../MobileFrame';
import { Button } from '../ui/button';
import { ArrowLeft, Tag, Copy, Check } from 'lucide-react';
import { useState } from 'react';

export function OffersScreen() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const coupons = [
    {
      code: 'FIRST50',
      title: '50% OFF on First Order',
      desc: 'Valid on orders above $15',
      discount: 'Up to $10',
      expiry: 'Valid till Jun 30, 2026',
    },
    {
      code: 'FLAT100',
      title: 'Flat $10 OFF',
      desc: 'Valid on all orders above $30',
      discount: '$10 OFF',
      expiry: 'Valid till Jun 15, 2026',
    },
    {
      code: 'FOODIE20',
      title: '20% OFF',
      desc: 'Valid on all orders',
      discount: 'Up to $8',
      expiry: 'Valid till Jun 20, 2026',
    },
    {
      code: 'FREESHIP',
      title: 'Free Delivery',
      desc: 'No minimum order value',
      discount: 'Free Delivery',
      expiry: 'Valid till Jun 25, 2026',
    },
  ];

  const handleCopy = (code: string) => {
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <MobileFrame title="15. Offers & Coupons Screen">
      <div className="h-full flex flex-col bg-white">
        {/* Header */}
        <div className="px-6 py-4 border-b border-neutral-200">
          <div className="flex items-center gap-3">
            <button>
              <ArrowLeft className="w-6 h-6 text-neutral-900" />
            </button>
            <h2 className="text-xl font-bold text-neutral-900">Offers & Coupons</h2>
          </div>
        </div>

        {/* Banner */}
        <div className="px-6 py-6 bg-neutral-900 text-white">
          <div className="flex items-center gap-3">
            <Tag className="w-8 h-8" />
            <div>
              <h3 className="font-bold text-lg mb-1">Great Savings</h3>
              <p className="text-sm text-neutral-300">
                Save more with exclusive offers and coupons
              </p>
            </div>
          </div>
        </div>

        {/* Coupons List - Scrollable */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          <div className="space-y-4">
            {coupons.map((coupon, index) => (
              <div
                key={index}
                className="border-2 border-neutral-300 rounded-lg overflow-hidden"
              >
                {/* Coupon Header */}
                <div className="bg-neutral-50 px-4 py-3 border-b-2 border-dashed border-neutral-300">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 bg-neutral-900 rounded-lg flex items-center justify-center">
                        <Tag className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="font-bold text-neutral-900">{coupon.code}</p>
                        <p className="text-xs text-neutral-600">{coupon.discount}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleCopy(coupon.code)}
                      className="px-3 py-1.5 bg-neutral-900 text-white rounded text-xs font-medium flex items-center gap-1.5"
                    >
                      {copiedCode === coupon.code ? (
                        <>
                          <Check className="w-3 h-3" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Coupon Details */}
                <div className="px-4 py-4">
                  <h4 className="font-semibold text-neutral-900 mb-2">
                    {coupon.title}
                  </h4>
                  <p className="text-sm text-neutral-600 mb-2">{coupon.desc}</p>
                  <p className="text-xs text-neutral-500">{coupon.expiry}</p>
                </div>

                {/* Apply Button */}
                <div className="px-4 pb-4">
                  <Button className="w-full bg-neutral-900 text-white hover:bg-neutral-800">
                    Apply Coupon
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Terms & Conditions */}
        <div className="border-t border-neutral-200 px-6 py-4 bg-neutral-50">
          <button className="text-sm text-neutral-600 underline">
            Terms & Conditions
          </button>
        </div>
      </div>
    </MobileFrame>
  );
}

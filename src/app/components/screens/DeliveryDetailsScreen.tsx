import { MobileFrame } from '../MobileFrame';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { ArrowLeft, MapPin } from 'lucide-react';

export function DeliveryDetailsScreen() {
  return (
    <MobileFrame title="09. Delivery Details Screen">
      <div className="h-full flex flex-col bg-white">
        {/* Header */}
        <div className="px-6 py-4 border-b border-neutral-200">
          <div className="flex items-center gap-3">
            <button>
              <ArrowLeft className="w-6 h-6 text-neutral-900" />
            </button>
            <h2 className="text-xl font-bold text-neutral-900">Delivery Details</h2>
          </div>
        </div>

        {/* Form - Scrollable */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {/* Saved Addresses */}
          <div className="mb-6">
            <h3 className="font-semibold text-neutral-900 mb-3">Saved Addresses</h3>
            <div className="space-y-3">
              <button className="w-full border-2 border-neutral-900 rounded-lg p-4 text-left">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-neutral-900 flex-shrink-0 mt-1" />
                  <div className="flex-1">
                    <p className="font-semibold text-neutral-900 mb-1">Home</p>
                    <p className="text-sm text-neutral-600">
                      123 Main Street, Apartment 4B, New York, NY 10001
                    </p>
                  </div>
                  <div className="w-5 h-5 border-2 border-neutral-900 rounded-full flex items-center justify-center">
                    <div className="w-3 h-3 bg-neutral-900 rounded-full"></div>
                  </div>
                </div>
              </button>

              <button className="w-full border-2 border-neutral-300 rounded-lg p-4 text-left">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-neutral-600 flex-shrink-0 mt-1" />
                  <div className="flex-1">
                    <p className="font-semibold text-neutral-900 mb-1">Work</p>
                    <p className="text-sm text-neutral-600">
                      456 Park Avenue, Floor 12, New York, NY 10022
                    </p>
                  </div>
                  <div className="w-5 h-5 border-2 border-neutral-300 rounded-full"></div>
                </div>
              </button>
            </div>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-neutral-300"></div>
            <span className="text-sm text-neutral-500">OR ADD NEW ADDRESS</span>
            <div className="flex-1 h-px bg-neutral-300"></div>
          </div>

          {/* New Address Form */}
          <div className="space-y-4">
            <div>
              <Label className="text-neutral-700 mb-2 block">Full Name</Label>
              <Input 
                type="text" 
                placeholder="Enter your name"
                className="border-2 border-neutral-300 py-6"
              />
            </div>

            <div>
              <Label className="text-neutral-700 mb-2 block">Phone Number</Label>
              <Input 
                type="tel" 
                placeholder="Enter phone number"
                className="border-2 border-neutral-300 py-6"
              />
            </div>

            <div>
              <Label className="text-neutral-700 mb-2 block">Delivery Address</Label>
              <Input 
                type="text" 
                placeholder="House/Flat/Block No."
                className="border-2 border-neutral-300 py-6 mb-3"
              />
              <Input 
                type="text" 
                placeholder="Apartment/Road/Area"
                className="border-2 border-neutral-300 py-6"
              />
            </div>

            <div>
              <Label className="text-neutral-700 mb-2 block">Landmark (Optional)</Label>
              <Input 
                type="text" 
                placeholder="E.g., Near park, Next to school"
                className="border-2 border-neutral-300 py-6"
              />
            </div>
          </div>
        </div>

        {/* Continue Button */}
        <div className="border-t-2 border-neutral-300 px-6 py-4 bg-white">
          <Button className="w-full bg-neutral-900 text-white hover:bg-neutral-800 py-6">
            Continue to Payment
          </Button>
        </div>
      </div>
    </MobileFrame>
  );
}

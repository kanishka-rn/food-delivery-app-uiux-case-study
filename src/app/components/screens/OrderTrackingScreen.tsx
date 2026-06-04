import { MobileFrame } from '../MobileFrame';
import { Button } from '../ui/button';
import { ArrowLeft, MapPin, Phone, Check } from 'lucide-react';

export function OrderTrackingScreen() {
  const trackingSteps = [
    { label: 'Order Confirmed', time: '2:30 PM', completed: true },
    { label: 'Preparing Food', time: '2:35 PM', completed: true },
    { label: 'Out for Delivery', time: '3:00 PM', completed: false },
    { label: 'Delivered', time: '', completed: false },
  ];

  return (
    <MobileFrame title="12. Order Tracking Screen">
      <div className="h-full flex flex-col bg-white">
        {/* Header */}
        <div className="px-6 py-4 border-b border-neutral-200">
          <div className="flex items-center gap-3">
            <button>
              <ArrowLeft className="w-6 h-6 text-neutral-900" />
            </button>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-neutral-900">Track Order</h2>
              <p className="text-sm text-neutral-600">Order #FD12345678</p>
            </div>
          </div>
        </div>

        {/* Content - Scrollable */}
        <div className="flex-1 overflow-y-auto">
          {/* Live Tracking Map Placeholder */}
          <div className="w-full h-64 bg-neutral-200 border-b border-neutral-300 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-12 h-12 text-neutral-500 mx-auto mb-2" />
              <p className="text-neutral-600">Live Tracking Map</p>
            </div>
          </div>

          {/* Delivery Info */}
          <div className="px-6 py-4 bg-neutral-50 border-b border-neutral-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-600 mb-1">Estimated Delivery Time</p>
                <p className="text-xl font-bold text-neutral-900">3:15 PM - 3:30 PM</p>
              </div>
              <div className="w-12 h-12 bg-neutral-900 rounded-full flex items-center justify-center text-white font-bold">
                25
                <span className="text-xs ml-0.5">min</span>
              </div>
            </div>
          </div>

          {/* Tracking Steps */}
          <div className="px-6 py-6">
            <h3 className="font-semibold text-neutral-900 mb-6">Order Status</h3>
            <div className="space-y-6">
              {trackingSteps.map((step, index) => (
                <div key={index} className="flex gap-4">
                  {/* Timeline */}
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        step.completed
                          ? 'bg-neutral-900 text-white'
                          : 'border-2 border-neutral-300 bg-white'
                      }`}
                    >
                      {step.completed ? (
                        <Check className="w-5 h-5" />
                      ) : (
                        <span className="text-sm font-semibold text-neutral-400">
                          {index + 1}
                        </span>
                      )}
                    </div>
                    {index < trackingSteps.length - 1 && (
                      <div
                        className={`w-0.5 h-12 ${
                          step.completed ? 'bg-neutral-900' : 'bg-neutral-300'
                        }`}
                      />
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 pb-6">
                    <p className="font-semibold text-neutral-900 mb-1">{step.label}</p>
                    {step.time && (
                      <p className="text-sm text-neutral-600">{step.time}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Delivery Partner Info */}
          <div className="mx-6 mb-6 border-2 border-neutral-300 rounded-lg p-4">
            <h4 className="font-semibold text-neutral-900 mb-3">Delivery Partner</h4>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-neutral-300 rounded-full"></div>
              <div className="flex-1">
                <p className="font-semibold text-neutral-900">John Smith</p>
                <p className="text-sm text-neutral-600">Delivery ID: DP789456</p>
              </div>
              <button className="w-10 h-10 bg-neutral-900 rounded-full flex items-center justify-center">
                <Phone className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        </div>

        {/* Help Button */}
        <div className="border-t-2 border-neutral-300 px-6 py-4 bg-white">
          <Button variant="outline" className="w-full border-2 border-neutral-300 py-6">
            Need Help?
          </Button>
        </div>
      </div>
    </MobileFrame>
  );
}

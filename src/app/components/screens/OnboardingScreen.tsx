import { MobileFrame } from '../MobileFrame';
import { Button } from '../ui/button';

export function OnboardingScreen() {
  return (
    <MobileFrame title="02. Onboarding Screen">
      <div className="h-full flex flex-col px-8 py-12 bg-white">
        {/* Illustration Placeholder */}
        <div className="flex-1 flex items-center justify-center">
          <div className="w-64 h-64 border-4 border-neutral-300 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <div className="w-32 h-32 bg-neutral-200 rounded-full mx-auto mb-4"></div>
              <p className="text-xs text-neutral-500">Food Illustration</p>
            </div>
          </div>
        </div>

        {/* Welcome Message */}
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold text-neutral-900 mb-3">Welcome to Food Delivery</h2>
          <p className="text-neutral-600">
            Order your favorite food from top restaurants and get it delivered to your doorstep
          </p>
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center gap-2 mb-8">
          <div className="w-8 h-2 bg-neutral-900 rounded-full"></div>
          <div className="w-2 h-2 bg-neutral-300 rounded-full"></div>
          <div className="w-2 h-2 bg-neutral-300 rounded-full"></div>
        </div>

        {/* Buttons */}
        <div className="space-y-3">
          <Button className="w-full bg-neutral-900 text-white hover:bg-neutral-800 py-6">
            Next
          </Button>
          <Button variant="ghost" className="w-full text-neutral-600">
            Skip
          </Button>
        </div>
      </div>
    </MobileFrame>
  );
}

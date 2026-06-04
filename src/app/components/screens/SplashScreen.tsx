import { MobileFrame } from '../MobileFrame';
import { Button } from '../ui/button';

export function SplashScreen() {
  return (
    <MobileFrame title="01. Splash Screen">
      <div className="h-full flex flex-col items-center justify-center px-8 bg-white">
        {/* Logo Placeholder */}
        <div className="w-32 h-32 border-4 border-neutral-900 rounded-2xl flex items-center justify-center mb-8">
          <div className="w-16 h-16 bg-neutral-900 rounded-lg"></div>
        </div>

        {/* App Name */}
        <h1 className="text-3xl font-bold text-neutral-900 mb-2">Food Delivery</h1>
        
        {/* Tagline */}
        <p className="text-neutral-600 mb-12">Delicious. Delivered.</p>

        {/* Get Started Button */}
        <div className="w-full max-w-xs">
          <Button className="w-full bg-neutral-900 text-white hover:bg-neutral-800 py-6">
            Get Started
          </Button>
        </div>
      </div>
    </MobileFrame>
  );
}

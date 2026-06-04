import { Outlet, useLocation, useNavigate } from 'react-router';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';

const screens = [
  { path: '/', name: 'Splash Screen' },
  { path: '/onboarding', name: 'Onboarding' },
  { path: '/login', name: 'Login / Sign Up' },
  { path: '/google-account', name: 'Google Account Selection' },
  { path: '/home', name: 'Home Screen' },
  { path: '/restaurant-details', name: 'Restaurant Details' },
  { path: '/menu', name: 'Menu' },
  { path: '/cart', name: 'Cart' },
  { path: '/delivery-details', name: 'Delivery Details' },
  { path: '/payment', name: 'Payment' },
  { path: '/order-confirmation', name: 'Order Confirmation' },
  { path: '/order-tracking', name: 'Order Tracking' },
  { path: '/order-history', name: 'Order History' },
  { path: '/favorites', name: 'Favorites' },
  { path: '/offers', name: 'Offers & Coupons' },
  { path: '/profile', name: 'Profile' },
  { path: '/help-support', name: 'Help & Support' },
];

export function PortfolioLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  
  const currentIndex = screens.findIndex(s => s.path === location.pathname);
  const currentScreen = screens[currentIndex];
  const canGoPrev = currentIndex > 0;
  const canGoNext = currentIndex < screens.length - 1;

  const handlePrev = () => {
    if (canGoPrev) {
      navigate(screens[currentIndex - 1].path);
    }
  };

  const handleNext = () => {
    if (canGoNext) {
      navigate(screens[currentIndex + 1].path);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <header className="bg-white border-b border-neutral-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-neutral-900">Food Delivery App</h1>
              <p className="text-neutral-600 mt-1">Low-Fidelity Mobile Wireframes • UX Case Study</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-neutral-600">
                Screen {currentIndex + 1} of {screens.length}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-12">
        {/* Project Overview */}
        {currentIndex === 0 && (
          <section className="mb-16 px-8">
            <div className="bg-white rounded-lg border border-neutral-200 p-8">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">Project Overview</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-2">Goal</h3>
                  <p className="text-neutral-600 text-sm">
                    Design a clean, user-friendly, low-fidelity mobile application that allows users to discover restaurants, order food, make payments, and track deliveries.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-2">Target Users</h3>
                  <ul className="text-neutral-600 text-sm space-y-1">
                    <li>• College students</li>
                    <li>• Working professionals</li>
                    <li>• Families</li>
                    <li>• Busy individuals</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-2">Design Approach</h3>
                  <p className="text-neutral-600 text-sm">
                    Low-fidelity wireframes using only black, white, and gray colors with simple boxes, placeholders, and minimal icons for a professional UX portfolio presentation.
                  </p>
                </div>
              </div>

              {/* User Personas */}
              <div className="border-t border-neutral-200 pt-8 mb-8">
                <h3 className="text-xl font-bold text-neutral-900 mb-4">User Personas</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="border border-neutral-200 rounded-lg p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-16 h-16 bg-neutral-300 rounded-full"></div>
                      <div>
                        <h4 className="font-semibold text-neutral-900">Rahul Kumar</h4>
                        <p className="text-sm text-neutral-600">21, College Student</p>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm font-medium text-neutral-700">Goals:</p>
                        <p className="text-sm text-neutral-600">Quick food ordering, affordable meals</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-neutral-700">Pain Points:</p>
                        <p className="text-sm text-neutral-600">Long registration process, confusing navigation</p>
                      </div>
                    </div>
                  </div>

                  <div className="border border-neutral-200 rounded-lg p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-16 h-16 bg-neutral-300 rounded-full"></div>
                      <div>
                        <h4 className="font-semibold text-neutral-900">Priya Sharma</h4>
                        <p className="text-sm text-neutral-600">29, Software Engineer</p>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm font-medium text-neutral-700">Goals:</p>
                        <p className="text-sm text-neutral-600">Fast delivery, accurate tracking</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-neutral-700">Pain Points:</p>
                        <p className="text-sm text-neutral-600">Delayed deliveries, poor updates</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* User Flow */}
              <div className="border-t border-neutral-200 pt-8 mb-8">
                <h3 className="text-xl font-bold text-neutral-900 mb-4">User Flow</h3>
                <div className="flex flex-wrap items-center gap-2 text-sm">
                  <span className="bg-neutral-900 text-white px-3 py-1 rounded">Start</span>
                  <ChevronRight className="w-4 h-4 text-neutral-400" />
                  <span className="bg-neutral-200 px-3 py-1 rounded">Splash Screen</span>
                  <ChevronRight className="w-4 h-4 text-neutral-400" />
                  <span className="bg-neutral-200 px-3 py-1 rounded">Onboarding</span>
                  <ChevronRight className="w-4 h-4 text-neutral-400" />
                  <span className="bg-neutral-200 px-3 py-1 rounded">Login/Sign Up</span>
                  <ChevronRight className="w-4 h-4 text-neutral-400" />
                  <span className="bg-neutral-200 px-3 py-1 rounded">Google Account</span>
                  <ChevronRight className="w-4 h-4 text-neutral-400" />
                  <span className="bg-neutral-200 px-3 py-1 rounded">Home</span>
                  <ChevronRight className="w-4 h-4 text-neutral-400" />
                  <span className="bg-neutral-200 px-3 py-1 rounded">Restaurant</span>
                  <ChevronRight className="w-4 h-4 text-neutral-400" />
                  <span className="bg-neutral-200 px-3 py-1 rounded">Menu</span>
                  <ChevronRight className="w-4 h-4 text-neutral-400" />
                  <span className="bg-neutral-200 px-3 py-1 rounded">Cart</span>
                  <ChevronRight className="w-4 h-4 text-neutral-400" />
                  <span className="bg-neutral-200 px-3 py-1 rounded">Delivery Details</span>
                  <ChevronRight className="w-4 h-4 text-neutral-400" />
                  <span className="bg-neutral-200 px-3 py-1 rounded">Payment</span>
                  <ChevronRight className="w-4 h-4 text-neutral-400" />
                  <span className="bg-neutral-200 px-3 py-1 rounded">Confirmation</span>
                  <ChevronRight className="w-4 h-4 text-neutral-400" />
                  <span className="bg-neutral-200 px-3 py-1 rounded">Tracking</span>
                  <ChevronRight className="w-4 h-4 text-neutral-400" />
                  <span className="bg-neutral-900 text-white px-3 py-1 rounded">Delivered</span>
                </div>
              </div>

              {/* Design Thinking Process */}
              <div className="border-t border-neutral-200 pt-8">
                <h3 className="text-xl font-bold text-neutral-900 mb-4">Design Thinking Process</h3>
                <div className="grid grid-cols-5 gap-4">
                  {['Empathize', 'Define', 'Ideate', 'Prototype', 'Test'].map((step, index) => (
                    <div key={step} className="text-center">
                      <div className="w-12 h-12 bg-neutral-900 text-white rounded-full flex items-center justify-center mx-auto mb-2 text-lg font-bold">
                        {index + 1}
                      </div>
                      <p className="text-sm font-medium text-neutral-900">{step}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Screen Display */}
        <div className="flex justify-center">
          <Outlet />
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between px-8 mt-12">
          <Button
            variant="outline"
            onClick={handlePrev}
            disabled={!canGoPrev}
            className="flex items-center gap-2"
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </Button>

          <div className="text-center">
            <p className="font-semibold text-neutral-900">{currentScreen?.name}</p>
            <p className="text-sm text-neutral-600">
              {currentIndex + 1} / {screens.length}
            </p>
          </div>

          <Button
            variant="outline"
            onClick={handleNext}
            disabled={!canGoNext}
            className="flex items-center gap-2"
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>

        {/* Screen List */}
        <div className="px-8 mt-8">
          <div className="bg-white border border-neutral-200 rounded-lg p-6">
            <h3 className="font-semibold text-neutral-900 mb-4">All Screens</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {screens.map((screen, index) => (
                <button
                  key={screen.path}
                  onClick={() => navigate(screen.path)}
                  className={`text-left px-3 py-2 rounded text-sm transition-colors ${
                    location.pathname === screen.path
                      ? 'bg-neutral-900 text-white'
                      : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                  }`}
                >
                  {index + 1}. {screen.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-neutral-200 mt-16">
        <div className="max-w-7xl mx-auto px-8 py-6 text-center text-sm text-neutral-600">
          Food Delivery App • Low-Fidelity Wireframes • UX Case Study 2026
        </div>
      </footer>
    </div>
  );
}

import { useState } from "react";
import MobileFrame from "./wireframes/MobileFrame";
import SplashScreen from "./wireframes/SplashScreen";
import OnboardingScreen from "./wireframes/OnboardingScreen";
import LoginScreen from "./wireframes/LoginScreen";
import GoogleAccountScreen from "./wireframes/GoogleAccountScreen";
import HomeScreen from "./wireframes/HomeScreen";
import RestaurantDetailsScreen from "./wireframes/RestaurantDetailsScreen";
import MenuScreen from "./wireframes/MenuScreen";
import CartScreen from "./wireframes/CartScreen";
import DeliveryDetailsScreen from "./wireframes/DeliveryDetailsScreen";
import PaymentScreen from "./wireframes/PaymentScreen";
import OrderConfirmationScreen from "./wireframes/OrderConfirmationScreen";
import OrderTrackingScreen from "./wireframes/OrderTrackingScreen";
import OrderHistoryScreen from "./wireframes/OrderHistoryScreen";
import FavoritesScreen from "./wireframes/FavoritesScreen";
import OffersScreen from "./wireframes/OffersScreen";
import ProfileScreen from "./wireframes/ProfileScreen";
import HelpSupportScreen from "./wireframes/HelpSupportScreen";

const screens = [
  { id: 1, name: "Splash Screen", component: SplashScreen },
  { id: 2, name: "Onboarding", component: OnboardingScreen },
  { id: 3, name: "Login/Sign Up", component: LoginScreen },
  { id: 4, name: "Google Account Selection", component: GoogleAccountScreen },
  { id: 5, name: "Home", component: HomeScreen },
  { id: 6, name: "Restaurant Details", component: RestaurantDetailsScreen },
  { id: 7, name: "Menu", component: MenuScreen },
  { id: 8, name: "Cart", component: CartScreen },
  { id: 9, name: "Delivery Details", component: DeliveryDetailsScreen },
  { id: 10, name: "Payment", component: PaymentScreen },
  { id: 11, name: "Order Confirmation", component: OrderConfirmationScreen },
  { id: 12, name: "Order Tracking", component: OrderTrackingScreen },
  { id: 13, name: "Order History", component: OrderHistoryScreen },
  { id: 14, name: "Favorites", component: FavoritesScreen },
  { id: 15, name: "Offers & Coupons", component: OffersScreen },
  { id: 16, name: "Profile", component: ProfileScreen },
  { id: 17, name: "Help & Support", component: HelpSupportScreen },
];

export default function Wireframes() {
  const [selectedScreen, setSelectedScreen] = useState(screens[0].id);
  
  const currentScreen = screens.find(s => s.id === selectedScreen);
  const ScreenComponent = currentScreen?.component;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Low-Fidelity Wireframes</h2>
        <p className="text-gray-600">
          All 17 screens designed with a mobile-first approach using grayscale colors,
          simple placeholders, and clear visual hierarchy.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Screen List */}
        <div className="lg:col-span-3">
          <div className="border border-gray-300 rounded-lg p-4 bg-white sticky top-24">
            <h3 className="font-semibold text-gray-900 mb-4">All Screens</h3>
            <div className="space-y-1">
              {screens.map((screen) => (
                <button
                  key={screen.id}
                  onClick={() => setSelectedScreen(screen.id)}
                  className={`w-full text-left px-3 py-2 rounded text-sm transition-colors ${
                    selectedScreen === screen.id
                      ? "bg-gray-900 text-white"
                      : "hover:bg-gray-100 text-gray-700"
                  }`}
                >
                  {screen.id}. {screen.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Screen Display */}
        <div className="lg:col-span-9">
          <div className="border border-gray-300 rounded-lg p-8 bg-gray-50">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-bold text-gray-900">
                  {currentScreen?.id}. {currentScreen?.name}
                </h3>
                <p className="text-sm text-gray-600">Mobile View - 375 x 812</p>
              </div>
              
              {/* Navigation Arrows */}
              <div className="flex gap-2">
                <button
                  onClick={() => setSelectedScreen(Math.max(1, selectedScreen - 1))}
                  disabled={selectedScreen === 1}
                  className="px-3 py-1 border border-gray-300 rounded text-sm disabled:opacity-30 disabled:cursor-not-allowed hover:bg-gray-100"
                >
                  ← Previous
                </button>
                <button
                  onClick={() => setSelectedScreen(Math.min(screens.length, selectedScreen + 1))}
                  disabled={selectedScreen === screens.length}
                  className="px-3 py-1 border border-gray-300 rounded text-sm disabled:opacity-30 disabled:cursor-not-allowed hover:bg-gray-100"
                >
                  Next →
                </button>
              </div>
            </div>

            {/* Mobile Frame with Screen */}
            <div className="flex justify-center">
              <MobileFrame>
                {ScreenComponent && <ScreenComponent />}
              </MobileFrame>
            </div>
          </div>
        </div>
      </div>

      {/* Screen Overview Grid */}
      <div className="mt-16">
        <h3 className="font-bold text-gray-900 mb-6">All Screens Overview</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {screens.map((screen) => {
            const Component = screen.component;
            return (
              <button
                key={screen.id}
                onClick={() => setSelectedScreen(screen.id)}
                className={`border-2 rounded-lg p-2 transition-all ${
                  selectedScreen === screen.id
                    ? "border-gray-900 bg-gray-50"
                    : "border-gray-200 hover:border-gray-400"
                }`}
              >
                <div className="aspect-[9/16] bg-white border border-gray-300 rounded overflow-hidden mb-2">
                  <div className="scale-[0.25] origin-top-left w-[400%] h-[400%]">
                    <Component />
                  </div>
                </div>
                <p className="text-xs text-gray-700 font-medium">{screen.id}. {screen.name}</p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

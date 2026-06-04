import { createBrowserRouter } from "react-router";
import { PortfolioLayout } from "./components/PortfolioLayout";
import { SplashScreen } from "./components/screens/SplashScreen";
import { OnboardingScreen } from "./components/screens/OnboardingScreen";
import { LoginScreen } from "./components/screens/LoginScreen";
import { GoogleAccountScreen } from "./components/screens/GoogleAccountScreen";
import { HomeScreen } from "./components/screens/HomeScreen";
import { RestaurantDetailsScreen } from "./components/screens/RestaurantDetailsScreen";
import { MenuScreen } from "./components/screens/MenuScreen";
import { CartScreen } from "./components/screens/CartScreen";
import { DeliveryDetailsScreen } from "./components/screens/DeliveryDetailsScreen";
import { PaymentScreen } from "./components/screens/PaymentScreen";
import { OrderConfirmationScreen } from "./components/screens/OrderConfirmationScreen";
import { OrderTrackingScreen } from "./components/screens/OrderTrackingScreen";
import { OrderHistoryScreen } from "./components/screens/OrderHistoryScreen";
import { FavoritesScreen } from "./components/screens/FavoritesScreen";
import { OffersScreen } from "./components/screens/OffersScreen";
import { ProfileScreen } from "./components/screens/ProfileScreen";
import { HelpSupportScreen } from "./components/screens/HelpSupportScreen";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: PortfolioLayout,
    children: [
      { index: true, Component: SplashScreen },
      { path: "onboarding", Component: OnboardingScreen },
      { path: "login", Component: LoginScreen },
      { path: "google-account", Component: GoogleAccountScreen },
      { path: "home", Component: HomeScreen },
      { path: "restaurant-details", Component: RestaurantDetailsScreen },
      { path: "menu", Component: MenuScreen },
      { path: "cart", Component: CartScreen },
      { path: "delivery-details", Component: DeliveryDetailsScreen },
      { path: "payment", Component: PaymentScreen },
      { path: "order-confirmation", Component: OrderConfirmationScreen },
      { path: "order-tracking", Component: OrderTrackingScreen },
      { path: "order-history", Component: OrderHistoryScreen },
      { path: "favorites", Component: FavoritesScreen },
      { path: "offers", Component: OffersScreen },
      { path: "profile", Component: ProfileScreen },
      { path: "help-support", Component: HelpSupportScreen },
    ],
  },
]);

export default function OnboardingScreen() {
  return (
    <div className="h-full flex flex-col bg-white">
      {/* Skip Button */}
      <div className="p-4 flex justify-end">
        <button className="text-sm text-gray-500 underline">Skip</button>
      </div>

      {/* Illustration Placeholder */}
      <div className="flex-1 flex items-center justify-center px-8">
        <div className="w-full max-w-sm">
          <div className="aspect-square border-2 border-gray-300 border-dashed rounded-lg flex items-center justify-center mb-8">
            <div className="text-center text-gray-400">
              <div className="text-sm">Food Illustration</div>
              <div className="text-xs">Placeholder</div>
            </div>
          </div>

          {/* Welcome Message */}
          <h2 className="text-xl font-bold text-gray-900 text-center mb-3">
            Welcome to Food Delivery
          </h2>
          <p className="text-sm text-gray-600 text-center mb-4">
            Order your favorite meals from the best restaurants in your area
          </p>

          {/* Pagination Dots */}
          <div className="flex justify-center gap-2 mb-8">
            <div className="w-2 h-2 bg-gray-900 rounded-full"></div>
            <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
            <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
          </div>
        </div>
      </div>

      {/* Next Button */}
      <div className="p-6">
        <div className="border-2 border-gray-900 rounded-lg px-6 py-3 text-center bg-gray-900">
          <span className="text-white font-semibold">Next</span>
        </div>
      </div>
    </div>
  );
}

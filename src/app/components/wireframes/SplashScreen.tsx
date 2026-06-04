export default function SplashScreen() {
  return (
    <div className="h-full flex flex-col items-center justify-center bg-white p-8">
      {/* Logo Placeholder */}
      <div className="w-32 h-32 border-4 border-gray-900 rounded-2xl flex items-center justify-center mb-8">
        <div className="text-center">
          <div className="text-xs text-gray-500 mb-1">APP</div>
          <div className="text-xs text-gray-500">LOGO</div>
        </div>
      </div>

      {/* App Name */}
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Food Delivery</h1>
      
      {/* Tagline */}
      <p className="text-gray-600 mb-12">Delicious. Delivered.</p>

      {/* Get Started Button */}
      <div className="w-full max-w-xs">
        <div className="border-2 border-gray-900 rounded-lg px-6 py-3 text-center bg-gray-900">
          <span className="text-white font-semibold">Get Started</span>
        </div>
      </div>
    </div>
  );
}

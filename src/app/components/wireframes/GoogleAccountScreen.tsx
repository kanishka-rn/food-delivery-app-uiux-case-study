export default function GoogleAccountScreen() {
  return (
    <div className="h-full flex flex-col bg-white p-6">
      {/* Header */}
      <div className="pt-8 pb-8">
        <h1 className="text-xl font-bold text-gray-900 mb-2">Choose an Account</h1>
        <p className="text-sm text-gray-600">Select a Google account to continue</p>
      </div>

      {/* Account List */}
      <div className="space-y-3 mb-6">
        {/* Account 1 */}
        <div className="border border-gray-300 rounded-lg p-4 bg-gray-50 hover:bg-gray-100">
          <div className="flex items-center gap-3">
            {/* Profile Picture */}
            <div className="w-12 h-12 border border-gray-400 rounded-full flex items-center justify-center bg-white flex-shrink-0">
              <span className="text-xs text-gray-400">IMG</span>
            </div>
            {/* Account Info */}
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold text-gray-900 truncate">John Doe</div>
              <div className="text-xs text-gray-600 truncate">john.doe@gmail.com</div>
            </div>
          </div>
        </div>

        {/* Account 2 */}
        <div className="border border-gray-300 rounded-lg p-4 bg-gray-50 hover:bg-gray-100">
          <div className="flex items-center gap-3">
            {/* Profile Picture */}
            <div className="w-12 h-12 border border-gray-400 rounded-full flex items-center justify-center bg-white flex-shrink-0">
              <span className="text-xs text-gray-400">IMG</span>
            </div>
            {/* Account Info */}
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold text-gray-900 truncate">Jane Smith</div>
              <div className="text-xs text-gray-600 truncate">jane.smith@gmail.com</div>
            </div>
          </div>
        </div>

        {/* Add Another Account */}
        <div className="border-2 border-gray-300 border-dashed rounded-lg p-4 bg-white hover:bg-gray-50">
          <div className="flex items-center gap-3">
            {/* Plus Icon */}
            <div className="w-12 h-12 border border-gray-400 rounded-full flex items-center justify-center bg-gray-100 flex-shrink-0">
              <span className="text-xl text-gray-600">+</span>
            </div>
            {/* Text */}
            <div className="flex-1">
              <div className="text-sm font-semibold text-gray-900">Add Another Account</div>
            </div>
          </div>
        </div>
      </div>

      {/* Continue Button */}
      <div className="mt-auto">
        <div className="border-2 border-gray-900 rounded-lg px-6 py-3 text-center bg-gray-900 mb-4">
          <span className="text-white font-semibold">Continue</span>
        </div>
        
        {/* Cancel */}
        <button className="w-full text-sm text-gray-600 underline">Cancel</button>
      </div>
    </div>
  );
}

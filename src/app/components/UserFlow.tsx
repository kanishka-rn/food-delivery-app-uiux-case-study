export default function UserFlow() {
  const flowSteps = [
    { step: "1", label: "Splash Screen", description: "App introduction" },
    { step: "2", label: "Onboarding", description: "Welcome screens" },
    { step: "3", label: "Login/Sign Up", description: "Authentication" },
    { step: "4", label: "Google Account Selection", description: "Choose account" },
    { step: "5", label: "Home", description: "Browse restaurants" },
    { step: "6", label: "Restaurant Details", description: "View info" },
    { step: "7", label: "Menu", description: "Select items" },
    { step: "8", label: "Cart", description: "Review order" },
    { step: "9", label: "Delivery Details", description: "Enter address" },
    { step: "10", label: "Payment", description: "Choose method" },
    { step: "11", label: "Order Confirmation", description: "Success message" },
    { step: "12", label: "Order Tracking", description: "Live updates" },
    { step: "13", label: "Delivered", description: "Completion" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">User Flow</h2>
        <p className="text-gray-600">
          The complete journey from app launch to order delivery, showing all key touchpoints
          and decision points in the user experience.
        </p>
      </div>

      {/* Main Flow Diagram */}
      <div className="border border-gray-300 rounded-lg p-8 bg-white mb-8">
        <h3 className="font-semibold text-gray-900 mb-6 text-center">
          Primary User Journey: Order Flow
        </h3>
        
        {/* Flow Steps */}
        <div className="space-y-4">
          {flowSteps.map((item, index) => (
            <div key={index}>
              {/* Step Card */}
              <div className="flex items-center gap-4">
                {/* Step Number */}
                <div className="flex-shrink-0 w-12 h-12 border-2 border-gray-900 rounded-full flex items-center justify-center bg-white">
                  <span className="font-bold text-gray-900">{item.step}</span>
                </div>
                
                {/* Step Content */}
                <div className="flex-1 border border-gray-300 rounded-lg p-4 bg-gray-50">
                  <h4 className="font-semibold text-gray-900">{item.label}</h4>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </div>
              </div>
              
              {/* Connector Arrow */}
              {index < flowSteps.length - 1 && (
                <div className="ml-6 h-8 border-l-2 border-gray-300 border-dashed"></div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Alternative Paths */}
      <div className="grid md:grid-cols-2 gap-8 mb-8">
        {/* Quick Reorder Path */}
        <div className="border border-gray-300 rounded-lg p-6 bg-gray-50">
          <h3 className="font-semibold text-gray-900 mb-4">Alternative Path 1: Quick Reorder</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 border border-gray-400 rounded-full flex items-center justify-center text-sm bg-white">
                A
              </div>
              <div className="text-sm text-gray-700">Login → Home</div>
            </div>
            <div className="ml-4 h-6 border-l border-gray-300 border-dashed"></div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 border border-gray-400 rounded-full flex items-center justify-center text-sm bg-white">
                B
              </div>
              <div className="text-sm text-gray-700">Order History</div>
            </div>
            <div className="ml-4 h-6 border-l border-gray-300 border-dashed"></div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 border border-gray-400 rounded-full flex items-center justify-center text-sm bg-white">
                C
              </div>
              <div className="text-sm text-gray-700">Tap Reorder</div>
            </div>
            <div className="ml-4 h-6 border-l border-gray-300 border-dashed"></div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 border border-gray-400 rounded-full flex items-center justify-center text-sm bg-white">
                D
              </div>
              <div className="text-sm text-gray-700">Confirm & Pay</div>
            </div>
          </div>
        </div>

        {/* Favorites Path */}
        <div className="border border-gray-300 rounded-lg p-6 bg-gray-50">
          <h3 className="font-semibold text-gray-900 mb-4">Alternative Path 2: From Favorites</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 border border-gray-400 rounded-full flex items-center justify-center text-sm bg-white">
                A
              </div>
              <div className="text-sm text-gray-700">Login → Home</div>
            </div>
            <div className="ml-4 h-6 border-l border-gray-300 border-dashed"></div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 border border-gray-400 rounded-full flex items-center justify-center text-sm bg-white">
                B
              </div>
              <div className="text-sm text-gray-700">Favorites Tab</div>
            </div>
            <div className="ml-4 h-6 border-l border-gray-300 border-dashed"></div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 border border-gray-400 rounded-full flex items-center justify-center text-sm bg-white">
                C
              </div>
              <div className="text-sm text-gray-700">Select Restaurant</div>
            </div>
            <div className="ml-4 h-6 border-l border-gray-300 border-dashed"></div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 border border-gray-400 rounded-full flex items-center justify-center text-sm bg-white">
                D
              </div>
              <div className="text-sm text-gray-700">Add Items & Checkout</div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Decision Points */}
      <div className="border border-gray-300 rounded-lg p-6 bg-gray-50">
        <h3 className="font-semibold text-gray-900 mb-4">Key Decision Points</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white border border-gray-200 p-4 rounded">
            <div className="w-10 h-10 border-2 border-gray-400 bg-gray-100 mb-3 flex items-center justify-center">
              <span className="text-xs font-bold">?</span>
            </div>
            <h4 className="text-sm font-semibold text-gray-900 mb-2">Authentication Method</h4>
            <p className="text-xs text-gray-600">
              • Email/Password<br/>
              • Google Sign-In<br/>
              • Skip for now
            </p>
          </div>
          
          <div className="bg-white border border-gray-200 p-4 rounded">
            <div className="w-10 h-10 border-2 border-gray-400 bg-gray-100 mb-3 flex items-center justify-center">
              <span className="text-xs font-bold">?</span>
            </div>
            <h4 className="text-sm font-semibold text-gray-900 mb-2">Discovery Method</h4>
            <p className="text-xs text-gray-600">
              • Browse categories<br/>
              • Search directly<br/>
              • View popular/recommended
            </p>
          </div>
          
          <div className="bg-white border border-gray-200 p-4 rounded">
            <div className="w-10 h-10 border-2 border-gray-400 bg-gray-100 mb-3 flex items-center justify-center">
              <span className="text-xs font-bold">?</span>
            </div>
            <h4 className="text-sm font-semibold text-gray-900 mb-2">Payment Method</h4>
            <p className="text-xs text-gray-600">
              • UPI<br/>
              • Credit/Debit Card<br/>
              • Net Banking<br/>
              • Cash on Delivery
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

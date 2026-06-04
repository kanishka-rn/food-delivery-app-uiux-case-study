export default function UserPersonas() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">User Personas</h2>
        <p className="text-gray-600">
          Understanding our target users through detailed personas helps guide design decisions
          and ensures the app meets real user needs.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Persona 1 */}
        <div className="border border-gray-300 rounded-lg overflow-hidden">
          {/* Header */}
          <div className="bg-gray-100 p-6 border-b border-gray-300">
            <div className="flex items-start gap-4">
              {/* Profile Picture Placeholder */}
              <div className="w-20 h-20 border-2 border-gray-400 rounded-full flex items-center justify-center bg-white">
                <div className="text-xs text-gray-400 text-center">Profile<br/>Photo</div>
              </div>
              
              <div className="flex-1">
                <h3 className="font-bold text-gray-900 mb-1">Rahul Kumar</h3>
                <p className="text-sm text-gray-600 mb-2">21 years old</p>
                <p className="text-sm text-gray-700 font-medium">College Student</p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 space-y-6">
            {/* Demographics */}
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-2">Demographics</h4>
              <div className="text-sm text-gray-600 space-y-1">
                <p>• Age: 21</p>
                <p>• Occupation: College Student</p>
                <p>• Location: Urban area</p>
                <p>• Tech Savviness: High</p>
              </div>
            </div>

            {/* Goals */}
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-2">Goals</h4>
              <div className="space-y-2">
                <div className="bg-gray-50 p-3 rounded border border-gray-200">
                  <p className="text-sm text-gray-700">Quick food ordering between classes</p>
                </div>
                <div className="bg-gray-50 p-3 rounded border border-gray-200">
                  <p className="text-sm text-gray-700">Find affordable meal options</p>
                </div>
                <div className="bg-gray-50 p-3 rounded border border-gray-200">
                  <p className="text-sm text-gray-700">Easy payment with UPI/cards</p>
                </div>
              </div>
            </div>

            {/* Pain Points */}
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-2">Pain Points</h4>
              <div className="space-y-2">
                <div className="bg-gray-100 p-3 rounded border border-gray-300">
                  <p className="text-sm text-gray-700">Long registration process</p>
                </div>
                <div className="bg-gray-100 p-3 rounded border border-gray-300">
                  <p className="text-sm text-gray-700">Confusing navigation</p>
                </div>
                <div className="bg-gray-100 p-3 rounded border border-gray-300">
                  <p className="text-sm text-gray-700">Limited payment options</p>
                </div>
              </div>
            </div>

            {/* Quote */}
            <div className="border-l-4 border-gray-400 pl-4 py-2 bg-gray-50">
              <p className="text-sm italic text-gray-700">
                "I need to order food quickly between my classes without wasting time on complicated apps."
              </p>
            </div>
          </div>
        </div>

        {/* Persona 2 */}
        <div className="border border-gray-300 rounded-lg overflow-hidden">
          {/* Header */}
          <div className="bg-gray-100 p-6 border-b border-gray-300">
            <div className="flex items-start gap-4">
              {/* Profile Picture Placeholder */}
              <div className="w-20 h-20 border-2 border-gray-400 rounded-full flex items-center justify-center bg-white">
                <div className="text-xs text-gray-400 text-center">Profile<br/>Photo</div>
              </div>
              
              <div className="flex-1">
                <h3 className="font-bold text-gray-900 mb-1">Priya Sharma</h3>
                <p className="text-sm text-gray-600 mb-2">29 years old</p>
                <p className="text-sm text-gray-700 font-medium">Software Engineer</p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 space-y-6">
            {/* Demographics */}
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-2">Demographics</h4>
              <div className="text-sm text-gray-600 space-y-1">
                <p>• Age: 29</p>
                <p>• Occupation: Software Engineer</p>
                <p>• Location: Metropolitan city</p>
                <p>• Tech Savviness: Very High</p>
              </div>
            </div>

            {/* Goals */}
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-2">Goals</h4>
              <div className="space-y-2">
                <div className="bg-gray-50 p-3 rounded border border-gray-200">
                  <p className="text-sm text-gray-700">Fast delivery during work hours</p>
                </div>
                <div className="bg-gray-50 p-3 rounded border border-gray-200">
                  <p className="text-sm text-gray-700">Accurate real-time order tracking</p>
                </div>
                <div className="bg-gray-50 p-3 rounded border border-gray-200">
                  <p className="text-sm text-gray-700">Save favorite restaurants and orders</p>
                </div>
              </div>
            </div>

            {/* Pain Points */}
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-2">Pain Points</h4>
              <div className="space-y-2">
                <div className="bg-gray-100 p-3 rounded border border-gray-300">
                  <p className="text-sm text-gray-700">Delayed deliveries without updates</p>
                </div>
                <div className="bg-gray-100 p-3 rounded border border-gray-300">
                  <p className="text-sm text-gray-700">Poor tracking accuracy</p>
                </div>
                <div className="bg-gray-100 p-3 rounded border border-gray-300">
                  <p className="text-sm text-gray-700">Inconsistent food quality</p>
                </div>
              </div>
            </div>

            {/* Quote */}
            <div className="border-l-4 border-gray-400 pl-4 py-2 bg-gray-50">
              <p className="text-sm italic text-gray-700">
                "I want to know exactly when my food will arrive so I can plan my work breaks accordingly."
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* User Needs Summary */}
      <div className="mt-12 border border-gray-300 rounded-lg p-8 bg-gray-50">
        <h3 className="font-bold text-gray-900 mb-4">Common User Needs</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-3">Must Have</h4>
            <ul className="text-sm text-gray-700 space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-gray-400">■</span>
                <span>Quick registration and login (Google Sign-In)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-gray-400">■</span>
                <span>Easy restaurant discovery and search</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-gray-400">■</span>
                <span>Fast checkout process</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-gray-400">■</span>
                <span>Real-time order tracking</span>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-3">Nice to Have</h4>
            <ul className="text-sm text-gray-700 space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-gray-400">□</span>
                <span>Order history and reorder functionality</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-gray-400">□</span>
                <span>Favorites and saved preferences</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-gray-400">□</span>
                <span>Multiple payment methods</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-gray-400">□</span>
                <span>Offers and coupons</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

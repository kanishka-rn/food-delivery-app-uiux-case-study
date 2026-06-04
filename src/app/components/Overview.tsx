export default function Overview() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">
          Food Delivery App
        </h2>
        <p className="text-xl text-gray-600 mb-2">
          Delicious. Delivered.
        </p>
        <p className="text-gray-500 max-w-2xl mx-auto">
          A user-friendly mobile application designed to help users discover restaurants,
          order food, make payments, and track deliveries with ease.
        </p>
      </div>

      {/* Project Details Grid */}
      <div className="grid md:grid-cols-2 gap-8 mb-16">
        {/* Project Goal */}
        <div className="border border-gray-200 p-6 rounded-lg">
          <h3 className="font-semibold text-gray-900 mb-3">Project Goal</h3>
          <p className="text-gray-600">
            Design a clean, user-friendly, low-fidelity mobile application that allows users
            to discover restaurants, order food, make payments, and track deliveries.
          </p>
        </div>

        {/* Target Users */}
        <div className="border border-gray-200 p-6 rounded-lg">
          <h3 className="font-semibold text-gray-900 mb-3">Target Users</h3>
          <ul className="text-gray-600 space-y-1">
            <li>• College students</li>
            <li>• Working professionals</li>
            <li>• Families</li>
            <li>• Busy individuals who order food online</li>
          </ul>
        </div>

        {/* Key Features */}
        <div className="border border-gray-200 p-6 rounded-lg">
          <h3 className="font-semibold text-gray-900 mb-3">Key Features</h3>
          <ul className="text-gray-600 space-y-1">
            <li>• Quick registration and login</li>
            <li>• Google Sign-In integration</li>
            <li>• Easy restaurant discovery</li>
            <li>• Fast checkout process</li>
            <li>• Multiple payment methods</li>
            <li>• Real-time order tracking</li>
            <li>• Order history and favorites</li>
          </ul>
        </div>

        {/* Design Approach */}
        <div className="border border-gray-200 p-6 rounded-lg">
          <h3 className="font-semibold text-gray-900 mb-3">Design Approach</h3>
          <ul className="text-gray-600 space-y-1">
            <li>• Low-fidelity wireframes</li>
            <li>• Mobile-first design</li>
            <li>• Minimalist grayscale palette</li>
            <li>• Clear visual hierarchy</li>
            <li>• Consistent spacing and alignment</li>
            <li>• Professional UX/UI standards</li>
          </ul>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
        <div className="text-center border border-gray-200 p-6 rounded-lg">
          <div className="text-3xl font-bold text-gray-900 mb-1">17</div>
          <div className="text-sm text-gray-600">Screens</div>
        </div>
        <div className="text-center border border-gray-200 p-6 rounded-lg">
          <div className="text-3xl font-bold text-gray-900 mb-1">2</div>
          <div className="text-sm text-gray-600">User Personas</div>
        </div>
        <div className="text-center border border-gray-200 p-6 rounded-lg">
          <div className="text-3xl font-bold text-gray-900 mb-1">5</div>
          <div className="text-sm text-gray-600">Design Phases</div>
        </div>
        <div className="text-center border border-gray-200 p-6 rounded-lg">
          <div className="text-3xl font-bold text-gray-900 mb-1">1</div>
          <div className="text-sm text-gray-600">User Flow</div>
        </div>
      </div>

      {/* Project Deliverables */}
      <div className="border border-gray-200 p-8 rounded-lg bg-gray-50">
        <h3 className="font-semibold text-gray-900 mb-4">Project Deliverables</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <h4 className="text-sm font-medium text-gray-900 mb-2">Research</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• User Personas</li>
              <li>• User Needs Analysis</li>
              <li>• Pain Points Identification</li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-medium text-gray-900 mb-2">Design</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• User Flow Diagram</li>
              <li>• Low-Fi Wireframes</li>
              <li>• Screen Layouts</li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-medium text-gray-900 mb-2">Process</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Design Thinking Framework</li>
              <li>• Iterative Approach</li>
              <li>• User-Centered Design</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

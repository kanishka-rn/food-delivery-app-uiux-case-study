export default function DesignThinking() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Design Thinking Process</h2>
        <p className="text-gray-600">
          A human-centered approach to innovation that follows five key phases to create
          solutions that truly meet user needs.
        </p>
      </div>

      {/* Process Flow */}
      <div className="space-y-8 mb-16">
        {/* Phase 1: Empathize */}
        <div className="border border-gray-300 rounded-lg overflow-hidden">
          <div className="bg-gray-900 text-white p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 border-2 border-white rounded-full flex items-center justify-center font-bold">
                1
              </div>
              <h3 className="font-bold">Empathize</h3>
            </div>
          </div>
          <div className="p-6 bg-white">
            <p className="text-gray-700 mb-4">
              Understanding the users and their needs through research and observation.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-2">Activities</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• User interviews with college students and professionals</li>
                  <li>• Observing food ordering behaviors</li>
                  <li>• Analyzing competitor apps</li>
                  <li>• Identifying pain points in current solutions</li>
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-2">Key Insights</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Users want quick authentication</li>
                  <li>• Real-time tracking is crucial</li>
                  <li>• Multiple payment options are expected</li>
                  <li>• Simple navigation is highly valued</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Phase 2: Define */}
        <div className="border border-gray-300 rounded-lg overflow-hidden">
          <div className="bg-gray-900 text-white p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 border-2 border-white rounded-full flex items-center justify-center font-bold">
                2
              </div>
              <h3 className="font-bold">Define</h3>
            </div>
          </div>
          <div className="p-6 bg-white">
            <p className="text-gray-700 mb-4">
              Clearly articulating the problem statement based on user insights.
            </p>
            <div className="bg-gray-50 border border-gray-200 p-6 rounded-lg mb-4">
              <h4 className="text-sm font-semibold text-gray-900 mb-2">Problem Statement</h4>
              <p className="text-gray-700 italic">
                "Busy users need a streamlined way to order food that minimizes time spent
                on navigation and authentication while providing reliable tracking and
                multiple payment options."
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-2">User Needs</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Fast login (Google Sign-In)</li>
                  <li>• Easy restaurant discovery</li>
                  <li>• Quick checkout</li>
                  <li>• Real-time order tracking</li>
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-2">Design Goals</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Reduce friction in ordering process</li>
                  <li>• Provide transparency in delivery</li>
                  <li>• Support diverse payment methods</li>
                  <li>• Enable quick reordering</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Phase 3: Ideate */}
        <div className="border border-gray-300 rounded-lg overflow-hidden">
          <div className="bg-gray-900 text-white p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 border-2 border-white rounded-full flex items-center justify-center font-bold">
                3
              </div>
              <h3 className="font-bold">Ideate</h3>
            </div>
          </div>
          <div className="p-6 bg-white">
            <p className="text-gray-700 mb-4">
              Generating a wide range of creative solutions and design alternatives.
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="border border-gray-200 p-4 rounded bg-gray-50">
                <h4 className="text-sm font-semibold text-gray-900 mb-2">Authentication</h4>
                <ul className="text-xs text-gray-600 space-y-1">
                  <li>✓ Google Sign-In</li>
                  <li>✓ Email/Password</li>
                  <li>✓ Multiple account support</li>
                  <li>✓ Skip option</li>
                </ul>
              </div>
              <div className="border border-gray-200 p-4 rounded bg-gray-50">
                <h4 className="text-sm font-semibold text-gray-900 mb-2">Navigation</h4>
                <ul className="text-xs text-gray-600 space-y-1">
                  <li>✓ Bottom tab bar</li>
                  <li>✓ Search-first approach</li>
                  <li>✓ Category filters</li>
                  <li>✓ Quick access to favorites</li>
                </ul>
              </div>
              <div className="border border-gray-200 p-4 rounded bg-gray-50">
                <h4 className="text-sm font-semibold text-gray-900 mb-2">Tracking</h4>
                <ul className="text-xs text-gray-600 space-y-1">
                  <li>✓ Visual progress indicator</li>
                  <li>✓ Live map integration</li>
                  <li>✓ Status notifications</li>
                  <li>✓ ETA updates</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Phase 4: Prototype */}
        <div className="border border-gray-300 rounded-lg overflow-hidden">
          <div className="bg-gray-900 text-white p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 border-2 border-white rounded-full flex items-center justify-center font-bold">
                4
              </div>
              <h3 className="font-bold">Prototype</h3>
            </div>
          </div>
          <div className="p-6 bg-white">
            <p className="text-gray-700 mb-4">
              Creating low-fidelity wireframes to visualize and test design concepts.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-2">Deliverables</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• 17 low-fidelity wireframes</li>
                  <li>• User flow diagrams</li>
                  <li>• Interactive prototypes</li>
                  <li>• Design system foundations</li>
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-2">Design Principles</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Mobile-first approach</li>
                  <li>• Grayscale color palette</li>
                  <li>• Clear visual hierarchy</li>
                  <li>• Consistent spacing</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Phase 5: Test */}
        <div className="border border-gray-300 rounded-lg overflow-hidden">
          <div className="bg-gray-900 text-white p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 border-2 border-white rounded-full flex items-center justify-center font-bold">
                5
              </div>
              <h3 className="font-bold">Test</h3>
            </div>
          </div>
          <div className="p-6 bg-white">
            <p className="text-gray-700 mb-4">
              Validating designs with real users and iterating based on feedback.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-2">Testing Methods</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Usability testing with target users</li>
                  <li>• A/B testing key flows</li>
                  <li>• Accessibility evaluation</li>
                  <li>• Performance testing</li>
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-2">Success Metrics</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Time to complete order</li>
                  <li>• User satisfaction score</li>
                  <li>• Task completion rate</li>
                  <li>• Error rate reduction</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Takeaways */}
      <div className="border border-gray-300 rounded-lg p-8 bg-gray-50">
        <h3 className="font-bold text-gray-900 mb-4">Key Takeaways</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white border border-gray-200 p-4 rounded">
            <h4 className="text-sm font-semibold text-gray-900 mb-2">User-Centered</h4>
            <p className="text-sm text-gray-600">
              Every design decision was made with user needs and pain points in mind,
              ensuring a solution that truly serves its audience.
            </p>
          </div>
          <div className="bg-white border border-gray-200 p-4 rounded">
            <h4 className="text-sm font-semibold text-gray-900 mb-2">Iterative Process</h4>
            <p className="text-sm text-gray-600">
              Design thinking is not linear - we constantly cycled back through phases
              to refine and improve the solution.
            </p>
          </div>
          <div className="bg-white border border-gray-200 p-4 rounded">
            <h4 className="text-sm font-semibold text-gray-900 mb-2">Collaborative</h4>
            <p className="text-sm text-gray-600">
              Involving stakeholders and users throughout the process ensured buy-in
              and created a more robust solution.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

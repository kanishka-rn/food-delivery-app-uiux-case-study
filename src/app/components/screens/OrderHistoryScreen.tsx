import { MobileFrame } from '../MobileFrame';
import { Button } from '../ui/button';
import { ArrowLeft, ChevronRight } from 'lucide-react';

export function OrderHistoryScreen() {
  const orders = [
    {
      id: '#FD12345678',
      restaurant: 'Pizza Palace',
      items: 'Margherita Pizza, Pepperoni Pizza +1',
      date: 'Today, 2:30 PM',
      status: 'Delivered',
      amount: '$44.96',
      completed: true,
    },
    {
      id: '#FD12345677',
      restaurant: 'Burger House',
      items: 'Cheese Burger, Fries, Coke',
      date: 'Yesterday, 7:45 PM',
      status: 'Delivered',
      amount: '$18.50',
      completed: true,
    },
    {
      id: '#FD12345676',
      restaurant: 'Dragon Kitchen',
      items: 'Fried Rice, Manchurian +2',
      date: 'Jun 2, 2026',
      status: 'Delivered',
      amount: '$32.99',
      completed: true,
    },
  ];

  return (
    <MobileFrame title="13. Order History Screen">
      <div className="h-full flex flex-col bg-white">
        {/* Header */}
        <div className="px-6 py-4 border-b border-neutral-200">
          <div className="flex items-center gap-3">
            <button>
              <ArrowLeft className="w-6 h-6 text-neutral-900" />
            </button>
            <h2 className="text-xl font-bold text-neutral-900">Order History</h2>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 px-6 py-3 border-b border-neutral-200 overflow-x-auto">
          <button className="px-4 py-2 bg-neutral-900 text-white rounded-full text-sm whitespace-nowrap">
            All Orders
          </button>
          <button className="px-4 py-2 bg-neutral-100 text-neutral-700 rounded-full text-sm whitespace-nowrap">
            Ongoing
          </button>
          <button className="px-4 py-2 bg-neutral-100 text-neutral-700 rounded-full text-sm whitespace-nowrap">
            Delivered
          </button>
          <button className="px-4 py-2 bg-neutral-100 text-neutral-700 rounded-full text-sm whitespace-nowrap">
            Cancelled
          </button>
        </div>

        {/* Orders List - Scrollable */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order.id}
                className="border-2 border-neutral-300 rounded-lg p-4 hover:border-neutral-900 cursor-pointer transition-colors"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h4 className="font-semibold text-neutral-900 mb-1">
                      {order.restaurant}
                    </h4>
                    <p className="text-sm text-neutral-600 mb-2">{order.items}</p>
                    <p className="text-xs text-neutral-500">{order.date}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-neutral-400 flex-shrink-0 ml-2" />
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-neutral-200">
                  <div>
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                        order.completed
                          ? 'bg-neutral-900 text-white'
                          : 'bg-neutral-200 text-neutral-700'
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-semibold text-neutral-900">
                      {order.amount}
                    </span>
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-2 border-neutral-300 text-xs"
                    >
                      Reorder
                    </Button>
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-neutral-200 flex gap-2">
                  <Button
                    size="sm"
                    variant="ghost"
                    className="flex-1 text-xs text-neutral-600"
                  >
                    View Details
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="flex-1 text-xs text-neutral-600"
                  >
                    Get Help
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MobileFrame>
  );
}

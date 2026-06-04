import { MobileFrame } from '../MobileFrame';
import { Button } from '../ui/button';
import { ArrowLeft, ChevronRight, MessageCircle, Mail, Phone, FileQuestion } from 'lucide-react';

export function HelpSupportScreen() {
  const faqs = [
    {
      question: 'How do I track my order?',
      category: 'Orders',
    },
    {
      question: 'How can I cancel my order?',
      category: 'Orders',
    },
    {
      question: 'What payment methods are accepted?',
      category: 'Payment',
    },
    {
      question: 'How do I apply a coupon code?',
      category: 'Offers',
    },
    {
      question: 'How long does delivery take?',
      category: 'Delivery',
    },
  ];

  const contactOptions = [
    { icon: MessageCircle, label: 'Chat Support', desc: 'Get instant help' },
    { icon: Mail, label: 'Email Us', desc: 'support@fooddelivery.com' },
    { icon: Phone, label: 'Call Us', desc: '1-800-FOOD-123' },
  ];

  return (
    <MobileFrame title="17. Help & Support Screen">
      <div className="h-full flex flex-col bg-white">
        {/* Header */}
        <div className="px-6 py-4 border-b border-neutral-200">
          <div className="flex items-center gap-3">
            <button>
              <ArrowLeft className="w-6 h-6 text-neutral-900" />
            </button>
            <h2 className="text-xl font-bold text-neutral-900">Help & Support</h2>
          </div>
        </div>

        {/* Content - Scrollable */}
        <div className="flex-1 overflow-y-auto">
          {/* Search */}
          <div className="px-6 py-6 border-b border-neutral-200">
            <input
              type="text"
              placeholder="Search for help..."
              className="w-full border-2 border-neutral-300 rounded-lg px-4 py-3 text-sm"
            />
          </div>

          {/* Quick Actions */}
          <div className="px-6 py-6 border-b border-neutral-200">
            <h3 className="font-semibold text-neutral-900 mb-4">Contact Us</h3>
            <div className="space-y-3">
              {contactOptions.map((option, index) => {
                const Icon = option.icon;
                return (
                  <button
                    key={index}
                    className="w-full border-2 border-neutral-300 rounded-lg p-4 hover:border-neutral-900 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-neutral-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Icon className="w-6 h-6 text-neutral-900" />
                      </div>
                      <div className="flex-1 text-left">
                        <p className="font-semibold text-neutral-900 mb-1">
                          {option.label}
                        </p>
                        <p className="text-sm text-neutral-600">{option.desc}</p>
                      </div>
                      <ChevronRight className="w-5 h-5 text-neutral-400 flex-shrink-0" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* FAQ */}
          <div className="px-6 py-6">
            <div className="flex items-center gap-2 mb-4">
              <FileQuestion className="w-5 h-5 text-neutral-900" />
              <h3 className="font-semibold text-neutral-900">
                Frequently Asked Questions
              </h3>
            </div>
            <div className="space-y-2">
              {faqs.map((faq, index) => (
                <button
                  key={index}
                  className="w-full text-left border-2 border-neutral-300 rounded-lg p-4 hover:border-neutral-900 transition-colors"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex-1">
                      <p className="font-medium text-neutral-900 mb-1">
                        {faq.question}
                      </p>
                      <span className="inline-block px-2 py-1 bg-neutral-100 text-neutral-600 rounded text-xs">
                        {faq.category}
                      </span>
                    </div>
                    <ChevronRight className="w-5 h-5 text-neutral-400 flex-shrink-0" />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Report Issue */}
          <div className="px-6 py-6 border-t border-neutral-200">
            <h3 className="font-semibold text-neutral-900 mb-3">Report an Issue</h3>
            <p className="text-sm text-neutral-600 mb-4">
              Having trouble with your order or the app? Let us know and we'll help you out.
            </p>
            <Button className="w-full bg-neutral-900 text-white hover:bg-neutral-800 py-6">
              Report Issue
            </Button>
          </div>

          {/* Feedback */}
          <div className="px-6 py-6 border-t border-neutral-200 bg-neutral-50">
            <h3 className="font-semibold text-neutral-900 mb-3">Share Feedback</h3>
            <p className="text-sm text-neutral-600 mb-4">
              We'd love to hear your thoughts on how we can improve your experience.
            </p>
            <Button variant="outline" className="w-full border-2 border-neutral-300 py-6">
              Send Feedback
            </Button>
          </div>
        </div>
      </div>
    </MobileFrame>
  );
}

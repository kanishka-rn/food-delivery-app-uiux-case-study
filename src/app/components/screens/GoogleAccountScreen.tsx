import { MobileFrame } from '../MobileFrame';
import { Button } from '../ui/button';
import { Check } from 'lucide-react';

export function GoogleAccountScreen() {
  const accounts = [
    { name: 'John Doe', email: 'john.doe@gmail.com' },
    { name: 'Jane Smith', email: 'jane.smith@gmail.com' },
  ];

  return (
    <MobileFrame title="04. Google Account Selection Screen">
      <div className="h-full flex flex-col px-8 py-12 bg-white">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-neutral-900 mb-2">Select Account</h2>
          <p className="text-neutral-600">Choose an account to continue</p>
        </div>

        {/* Account List */}
        <div className="flex-1 space-y-3 mb-6">
          {accounts.map((account, index) => (
            <button
              key={index}
              className="w-full border-2 border-neutral-300 rounded-lg p-4 flex items-center gap-4 hover:border-neutral-900 transition-colors"
            >
              <div className="w-12 h-12 bg-neutral-300 rounded-full flex-shrink-0"></div>
              <div className="flex-1 text-left">
                <p className="font-semibold text-neutral-900">{account.name}</p>
                <p className="text-sm text-neutral-600">{account.email}</p>
              </div>
              <Check className="w-5 h-5 text-neutral-400" />
            </button>
          ))}

          {/* Add Another Account */}
          <button className="w-full border-2 border-dashed border-neutral-300 rounded-lg p-4 flex items-center gap-4 hover:border-neutral-900 transition-colors">
            <div className="w-12 h-12 border-2 border-neutral-400 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-2xl text-neutral-400">+</span>
            </div>
            <div className="flex-1 text-left">
              <p className="font-semibold text-neutral-900">Add Another Account</p>
              <p className="text-sm text-neutral-600">Sign in with a different account</p>
            </div>
          </button>
        </div>

        {/* Continue Button */}
        <Button className="w-full bg-neutral-900 text-white hover:bg-neutral-800 py-6">
          Continue
        </Button>
      </div>
    </MobileFrame>
  );
}

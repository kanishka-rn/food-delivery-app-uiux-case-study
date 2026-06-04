import { MobileFrame } from '../MobileFrame';
import { ArrowLeft, ChevronRight, User, ShoppingBag, Heart, MapPin, CreditCard, Settings, HelpCircle, LogOut } from 'lucide-react';

export function ProfileScreen() {
  const menuItems = [
    { icon: ShoppingBag, label: 'My Orders', badge: '3' },
    { icon: Heart, label: 'Favorites' },
    { icon: MapPin, label: 'Saved Addresses', badge: '2' },
    { icon: CreditCard, label: 'Payment Methods' },
    { icon: Settings, label: 'Settings' },
    { icon: HelpCircle, label: 'Help & Support' },
  ];

  return (
    <MobileFrame title="16. Profile Screen">
      <div className="h-full flex flex-col bg-white">
        {/* Header */}
        <div className="px-6 py-4 border-b border-neutral-200">
          <div className="flex items-center gap-3">
            <button>
              <ArrowLeft className="w-6 h-6 text-neutral-900" />
            </button>
            <h2 className="text-xl font-bold text-neutral-900">Profile</h2>
          </div>
        </div>

        {/* Content - Scrollable */}
        <div className="flex-1 overflow-y-auto">
          {/* User Info */}
          <div className="px-6 py-8 bg-neutral-50 border-b border-neutral-200">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-20 h-20 bg-neutral-300 rounded-full flex items-center justify-center">
                <User className="w-10 h-10 text-neutral-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-neutral-900 mb-1">John Doe</h3>
                <p className="text-sm text-neutral-600 mb-1">john.doe@gmail.com</p>
                <p className="text-sm text-neutral-600">+1 (555) 123-4567</p>
              </div>
            </div>
            <button className="w-full border-2 border-neutral-300 rounded-lg py-3 text-neutral-900 font-medium hover:border-neutral-900">
              Edit Profile
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 px-6 py-6 border-b border-neutral-200">
            <div className="text-center">
              <p className="text-2xl font-bold text-neutral-900 mb-1">24</p>
              <p className="text-xs text-neutral-600">Orders</p>
            </div>
            <div className="text-center border-x border-neutral-200">
              <p className="text-2xl font-bold text-neutral-900 mb-1">8</p>
              <p className="text-xs text-neutral-600">Favorites</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-neutral-900 mb-1">$248</p>
              <p className="text-xs text-neutral-600">Spent</p>
            </div>
          </div>

          {/* Menu Items */}
          <div className="px-6 py-4">
            <div className="space-y-2">
              {menuItems.map((item, index) => {
                const Icon = item.icon;
                return (
                  <button
                    key={index}
                    className="w-full flex items-center gap-4 p-4 rounded-lg hover:bg-neutral-50 transition-colors"
                  >
                    <div className="w-10 h-10 bg-neutral-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-neutral-900" />
                    </div>
                    <span className="flex-1 text-left font-medium text-neutral-900">
                      {item.label}
                    </span>
                    {item.badge && (
                      <span className="px-2 py-1 bg-neutral-900 text-white rounded-full text-xs font-medium">
                        {item.badge}
                      </span>
                    )}
                    <ChevronRight className="w-5 h-5 text-neutral-400 flex-shrink-0" />
                  </button>
                );
              })}
            </div>
          </div>

          {/* App Info */}
          <div className="px-6 py-4 border-t border-neutral-200">
            <div className="space-y-2">
              <button className="w-full text-left px-4 py-3 text-sm text-neutral-600 hover:bg-neutral-50 rounded-lg">
                About App
              </button>
              <button className="w-full text-left px-4 py-3 text-sm text-neutral-600 hover:bg-neutral-50 rounded-lg">
                Privacy Policy
              </button>
              <button className="w-full text-left px-4 py-3 text-sm text-neutral-600 hover:bg-neutral-50 rounded-lg">
                Terms & Conditions
              </button>
            </div>
          </div>

          {/* Logout */}
          <div className="px-6 py-6 border-t border-neutral-200">
            <button className="w-full flex items-center justify-center gap-2 py-4 border-2 border-neutral-300 rounded-lg text-neutral-900 font-medium hover:border-neutral-900 hover:bg-neutral-50">
              <LogOut className="w-5 h-5" />
              Logout
            </button>
          </div>

          {/* Version */}
          <div className="px-6 pb-6 text-center">
            <p className="text-xs text-neutral-500">Version 1.0.0</p>
          </div>
        </div>
      </div>
    </MobileFrame>
  );
}

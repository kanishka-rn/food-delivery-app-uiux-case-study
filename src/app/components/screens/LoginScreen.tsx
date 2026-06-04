import { MobileFrame } from '../MobileFrame';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';

export function LoginScreen() {
  return (
    <MobileFrame title="03. Login / Sign Up Screen">
      <div className="h-full flex flex-col px-8 py-12 bg-white overflow-y-auto">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-neutral-900 mb-2">Login</h2>
          <p className="text-neutral-600">Welcome back! Please login to continue</p>
        </div>

        {/* Email Field */}
        <div className="mb-4">
          <Label className="text-neutral-700 mb-2 block">Email</Label>
          <Input 
            type="email" 
            placeholder="Enter your email"
            className="border-2 border-neutral-300 py-6"
          />
        </div>

        {/* Password Field */}
        <div className="mb-4">
          <Label className="text-neutral-700 mb-2 block">Password</Label>
          <Input 
            type="password" 
            placeholder="Enter your password"
            className="border-2 border-neutral-300 py-6"
          />
        </div>

        {/* Forgot Password */}
        <div className="mb-6 text-right">
          <button className="text-sm text-neutral-600 underline">
            Forgot Password?
          </button>
        </div>

        {/* Login Button */}
        <Button className="w-full bg-neutral-900 text-white hover:bg-neutral-800 py-6 mb-6">
          Login
        </Button>

        {/* Divider */}
        <div className="flex items-center gap-3 mb-6">
          <div className="flex-1 h-px bg-neutral-300"></div>
          <span className="text-sm text-neutral-500">OR</span>
          <div className="flex-1 h-px bg-neutral-300"></div>
        </div>

        {/* Continue with Google */}
        <Button variant="outline" className="w-full border-2 border-neutral-300 py-6 mb-3">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 bg-neutral-300 rounded-full"></div>
            <span>Continue with Google</span>
          </div>
        </Button>

        {/* Use Another Account */}
        <Button variant="outline" className="w-full border-2 border-neutral-300 py-6 mb-6">
          Use Another Account
        </Button>

        {/* Sign Up Option */}
        <div className="text-center">
          <p className="text-sm text-neutral-600">
            Don't have an account?{' '}
            <button className="text-neutral-900 font-semibold underline">
              Sign Up
            </button>
          </p>
        </div>
      </div>
    </MobileFrame>
  );
}

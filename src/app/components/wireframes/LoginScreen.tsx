export default function LoginScreen() {
  return (
    <div className="h-full flex flex-col bg-white p-6">
      {/* Header */}
      <div className="pt-8 pb-12">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Welcome Back</h1>
        <p className="text-sm text-gray-600">Login to your account</p>
      </div>

      {/* Form Fields */}
      <div className="space-y-4 mb-6">
        {/* Email Field */}
        <div>
          <label className="text-xs text-gray-700 mb-1 block">Email</label>
          <div className="border border-gray-300 rounded-lg px-4 py-3 bg-gray-50">
            <span className="text-sm text-gray-400">Enter your email</span>
          </div>
        </div>

        {/* Password Field */}
        <div>
          <label className="text-xs text-gray-700 mb-1 block">Password</label>
          <div className="border border-gray-300 rounded-lg px-4 py-3 bg-gray-50">
            <span className="text-sm text-gray-400">Enter your password</span>
          </div>
        </div>

        {/* Forgot Password */}
        <div className="text-right">
          <button className="text-xs text-gray-600 underline">Forgot Password?</button>
        </div>
      </div>

      {/* Login Button */}
      <div className="border-2 border-gray-900 rounded-lg px-6 py-3 text-center bg-gray-900 mb-6">
        <span className="text-white font-semibold">Login</span>
      </div>

      {/* Divider */}
      <div className="flex items-center gap-4 mb-6">
        <div className="flex-1 border-t border-gray-300"></div>
        <span className="text-xs text-gray-500">OR</span>
        <div className="flex-1 border-t border-gray-300"></div>
      </div>

      {/* Google Sign In */}
      <div className="border-2 border-gray-300 rounded-lg px-6 py-3 text-center bg-white mb-3">
        <span className="text-gray-900 font-semibold text-sm">Continue with Google</span>
      </div>

      {/* Use Another Account */}
      <div className="border border-gray-300 rounded-lg px-6 py-3 text-center bg-white mb-6">
        <span className="text-gray-700 text-sm">Use Another Account</span>
      </div>

      {/* Sign Up Link */}
      <div className="text-center mt-auto pb-4">
        <span className="text-sm text-gray-600">Don't have an account? </span>
        <button className="text-sm text-gray-900 font-semibold underline">Sign Up</button>
      </div>
    </div>
  );
}

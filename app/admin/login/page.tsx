import AdminLoginForm from '@/components/auth/AdminLoginForm';
import Link from 'next/link';

export default function AdminLoginPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-6xl grid md:grid-cols-2 gap-12 items-center">
        <div className="hidden md:block text-white">
          <Link href="/" className="inline-block mb-8">
            <span className="text-3xl font-bold text-white">ECU Master</span>
          </Link>
          <h1 className="text-4xl font-bold mb-6">
            Admin Control Panel
          </h1>
          <p className="text-xl text-gray-300 mb-8">
            Manage users, courses, and platform settings from your centralized dashboard.
          </p>
          <div className="space-y-4">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <h3 className="font-semibold mb-2">User Management</h3>
              <p className="text-gray-300 text-sm">View, edit, and manage all registered users</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <h3 className="font-semibold mb-2">Content Control</h3>
              <p className="text-gray-300 text-sm">Add and update course modules and lessons</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <h3 className="font-semibold mb-2">Analytics</h3>
              <p className="text-gray-300 text-sm">Track platform performance and user engagement</p>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col items-center">
          <div className="md:hidden mb-8 text-center">
            <Link href="/">
              <span className="text-3xl font-bold text-white">ECU Master</span>
            </Link>
          </div>
          <AdminLoginForm />
        </div>
      </div>
    </div>
  );
}

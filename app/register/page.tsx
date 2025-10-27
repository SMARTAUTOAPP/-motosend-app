import RegisterForm from '@/components/auth/RegisterForm';
import Link from 'next/link';

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-6xl grid md:grid-cols-2 gap-12 items-center">
        <div className="hidden md:block">
          <Link href="/" className="inline-block mb-8">
            <span className="text-3xl font-bold text-primary-700">ECU Master</span>
          </Link>
          <h1 className="text-4xl font-bold text-gray-900 mb-6">
            Start Your ECU Mastery Journey
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Join thousands of professionals learning advanced ECU repair and diagnostic techniques.
          </p>
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="font-semibold text-gray-900 mb-4">What you'll get:</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-3">
                <div className="w-5 h-5 bg-primary-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-gray-700">Lifetime access to all course materials</span>
              </li>
              <li className="flex items-center space-x-3">
                <div className="w-5 h-5 bg-primary-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-gray-700">Certificate of completion</span>
              </li>
              <li className="flex items-center space-x-3">
                <div className="w-5 h-5 bg-primary-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-gray-700">Expert instructor support</span>
              </li>
              <li className="flex items-center space-x-3">
                <div className="w-5 h-5 bg-primary-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-gray-700">Hands-on practical projects</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="flex flex-col items-center">
          <div className="md:hidden mb-8 text-center">
            <Link href="/">
              <span className="text-3xl font-bold text-primary-700">ECU Master</span>
            </Link>
          </div>
          <RegisterForm />
        </div>
      </div>
    </div>
  );
}

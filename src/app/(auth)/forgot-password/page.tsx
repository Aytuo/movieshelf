import AuthVisual from '@/components/auth/auth-visual';
import ForgotPasswordForm from '@/components/auth/forgot-password-form';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Forgot password',
  description:
    'Forgot your MovieShelf password? Request a secure password reset link to regain access to your account.',
  robots: {
    index: false,
    follow: true,
  },
};

const ForgotPasswordPage = () => {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex items-center justify-center px-6 py-12 sm:px-10 lg:px-16 xl:px-24">
        <div className="w-full max-w-md">
          <ForgotPasswordForm />
        </div>
      </div>

      <AuthVisual />
    </div>
  );
};

export default ForgotPasswordPage;

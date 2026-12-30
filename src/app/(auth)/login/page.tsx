import AuthVisual from '@/components/auth/auth-visual';
import LoginForm from '@/components/auth/login-form';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sign in',
  description:
    'Sign in to your MovieShelf account to access your personal movie and TV collection, ratings, favorites and watch history.',
  robots: {
    index: false,
    follow: true,
  },
};

const LoginPage = () => {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex items-center justify-center px-6 py-12 sm:px-10 lg:px-16 xl:px-24">
        <div className="w-full max-w-md">
          <LoginForm />
        </div>
      </div>

      <AuthVisual />
    </div>
  );
};

export default LoginPage;

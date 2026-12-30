import AuthVisual from '@/components/auth/auth-visual';
import RegisterForm from '@/components/auth/register-form';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Create your account',
  description:
    'Create your MovieShelf account to build a personal collection of movies and TV shows, rate what you watch and discover stories that match your taste.',
  robots: {
    index: false,
    follow: true,
  },
};

const RegisterPage = () => {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex items-center justify-center px-6 py-12 sm:px-10 lg:px-16 xl:px-24">
        <div className="w-full max-w-md">
          <RegisterForm />
        </div>
      </div>

      <AuthVisual />
    </div>
  );
};

export default RegisterPage;

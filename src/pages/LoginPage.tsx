import { FormEvent, useState } from 'react';

interface LoginPageProps {
  onCustomerLogin: (emailOrPhone: string) => void;
  onEnterAdminLogin: () => void;
}

export function LoginPage({ onCustomerLogin, onEnterAdminLogin }: LoginPageProps) {
  const [identifier, setIdentifier] = useState('usman@lahore.pk');
  const [password, setPassword] = useState('••••••••');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onCustomerLogin(identifier.trim() || 'Usman Raza');
  };

  return (
    <div className="page-enter py-section px-gutter-md">
      <form
        onSubmit={handleSubmit}
        className="max-w-md mx-auto bg-surface text-on-surface rounded-xl p-gutter-xl shadow-lg flex flex-col gap-gutter-md"
      >
        <h1 className="font-headline text-headline-xl text-secondary uppercase text-center">
          Customer Login
        </h1>
        <input
          type="text"
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
          placeholder="Email or Phone"
          className="rounded-lg border border-outline-subtle bg-surface-container/50 px-3 py-2.5 text-on-surface focus:outline-none focus:border-primary"
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          className="rounded-lg border border-outline-subtle bg-surface-container/50 px-3 py-2.5 text-on-surface focus:outline-none focus:border-primary"
        />
        <button
          type="submit"
          className="btn-proto w-full bg-primary text-on-primary font-label text-label-lg py-3 rounded-full hover:bg-flame-yellow"
        >
          Sign In
        </button>
        <div className="border-t border-outline-subtle pt-gutter-sm text-center">
          <button
            type="button"
            onClick={onEnterAdminLogin}
            className="font-label text-label-lg text-outline hover:text-secondary underline"
          >
            Login as Admin →
          </button>
        </div>
      </form>
    </div>
  );
}

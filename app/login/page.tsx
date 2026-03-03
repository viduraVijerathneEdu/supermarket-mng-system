'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth/provider';

export default function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState('cashier@demo.com');
  const [password, setPassword] = useState('Password123!');
  const [error, setError] = useState('');
  const router = useRouter();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login(email, password);
      router.push('/dashboard');
    } catch {
      setError('Invalid credentials');
    }
  };

  return (
    <main className="mx-auto mt-20 max-w-md rounded-xl border border-muted p-6">
      <h1 className="mb-4 text-2xl font-semibold">Sign in</h1>
      <form onSubmit={onSubmit} className="space-y-3">
        <input className="w-full rounded border p-2" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input className="w-full rounded border p-2" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        {error ? <p className="text-sm text-red-500">{error}</p> : null}
        <button className="w-full rounded bg-primary py-2 text-white">Login</button>
      </form>
    </main>
  );
}

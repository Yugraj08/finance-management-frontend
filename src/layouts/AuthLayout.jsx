import { Outlet } from 'react-router-dom';
import { Zap } from 'lucide-react';

export default function AuthLayout() {
  return (
    <main className="auth-shell">
      <section className="auth-art">
        <div className="wordmark"><Zap aria-hidden="true" />FinanceIQ</div>
        <h1>Smart money,<br />smarter decisions.</h1>
        <div className="card-stack" aria-hidden="true"><i /><i /><i /></div>
      </section>
      <section className="auth-form"><Outlet /></section>
    </main>
  );
}

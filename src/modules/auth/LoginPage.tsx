import { AlertTriangle, LogIn, Mail, ShieldCheck } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { env } from '../../shared/lib/env';
import { cn } from '../../shared/lib/cn';
import { ActionButton, TextInput } from '../../shared/ui/controls';
import { useAuth } from './AuthProvider';

export function LoginPage() {
  const navigate = useNavigate();
  const { login, loading } = useAuth();
  const [email, setEmail] = useState('sarah.chen@example.com');
  const [name, setName] = useState('Sarah Chen');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      await login({ email, name });
      navigate('/');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-neutral-25 to-white flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-3xl grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3 bg-white shadow-lg rounded-2xl p-10 border border-neutral-100">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-xs uppercase tracking-[0.08em] text-brand-orange font-semibold mb-2">
                Demo login
              </p>
              <h1 className="text-3xl font-display text-ink">LLM-Assisted Inbox</h1>
              <p className="text-neutral-500 text-sm mt-2">
                Sign in to preview the Inbox and Admin experiences.
              </p>
            </div>
            <span className="inline-flex items-center gap-2 text-xs bg-neutral-100 text-neutral-600 px-3 py-1 rounded-full">
              <AlertTriangle size={14} className="text-brand-orange" />
              Mock mode
            </span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="block space-y-2">
              <span className="text-sm font-semibold text-neutral-700 flex items-center gap-2">
                <Mail size={16} className="text-brand-blue" />
                Work email
              </span>
              <TextInput
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                type="email"
              />
            </label>

            <label className="block space-y-2">
              <span className="text-sm font-semibold text-neutral-700 flex items-center gap-2">
                <ShieldCheck size={16} className="text-brand-blue" />
                Display name
              </span>
              <TextInput
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Team member name"
              />
            </label>

            <div className="pt-2">
              <ActionButton
                htmlType="submit"
                block
                tone="primary"
                icon={<LogIn size={16} />}
                loading={loading || submitting}
                disabled={loading || submitting}
              >
                Enter inbox
              </ActionButton>
            </div>
            <p className="text-xs text-neutral-500">
              This is a password-free mock login. Data stays in-memory and follows strict camelCase JSON with Zod
              validation.
            </p>
          </form>
        </div>

        <div className="lg:col-span-2 bg-gradient-to-br from-brand-blue/10 via-white to-brand-orange/10 border border-neutral-100 rounded-2xl p-8 shadow-inner space-y-4">
          <div className="flex items-center gap-3">
            <div className="bg-white rounded-full w-12 h-12 flex items-center justify-center shadow">
              <AlertTriangle className="text-brand-orange" size={24} />
            </div>
            <div>
              <p className="text-sm font-semibold text-neutral-800">Mock server</p>
              <p className="text-neutral-500 text-xs">
                Responses are generated locally for demo mode, no real backend required.
              </p>
            </div>
          </div>
          <div className="space-y-2 text-sm text-neutral-700">
            <p className="font-semibold">What to expect</p>
            <ul className="list-disc pl-5 space-y-1 text-neutral-600">
              <li>Inbox with conversations, AI suggestions, and auto-drafts.</li>
              <li>Admin panel entry point for policy packs, knowledge base, and more.</li>
              <li>Strict schema validation via Zod — mock data is camelCase.</li>
            </ul>
          </div>

          <div
            className={cn(
              'text-xs px-3 py-2 rounded-xl inline-flex items-center gap-2',
              env.useMock ? 'bg-brand-blue/10 text-brand-blue' : 'bg-warning/20 text-warning',
            )}
          >
            <span className="inline-block w-2 h-2 rounded-full bg-brand-blue" />
            Mock mode {env.useMock ? 'enabled' : 'disabled'}
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;

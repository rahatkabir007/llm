import { Inbox, Lock, Mail } from 'lucide-react';
import { FormEvent, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { ActionButton, TextInput } from '../../shared/ui/controls';
import { useAuth } from './AuthProvider';

export function LoginPage() {
  const navigate = useNavigate();
  const { login, loading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const derivedName = useMemo(() => {
    const [namePart] = email.split('@');
    if (!namePart) return 'Demo User';
    return namePart
      .split(/[._-]/)
      .filter(Boolean)
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(' ');
  }, [email]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      await login({ email, name: derivedName || 'Demo User' });
      navigate('/');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10 bg-[#eef9ff]">
      <div className="w-[25%] space-y-6 text-center">
        <div className="mx-auto w-14 h-14 rounded-2xl bg-black text-white flex items-center justify-center">
          <Inbox size={28} />
        </div>
        <div>
          <h1 className="text-3xl font-display text-ink">LLM-Assisted Inbox</h1>
          <p className="text-neutral-500 mt-1 text-sm">AI-powered conversation management</p>
        </div>

        <div className="bg-white rounded-2xl shadow-md border border-neutral-100 p-7 text-left">
          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="block space-y-2">
              <span className="text-sm font-semibold text-neutral-700 flex items-center gap-2">
                <Mail size={16} className="text-neutral-600" />
                Email
              </span>
              <TextInput
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                type="email"
              />
            </label>

            <label className="block space-y-2">
              <span className="text-sm font-semibold text-neutral-700 flex items-center gap-2">
                <Lock size={16} className="text-neutral-600" />
                Password
              </span>
              <TextInput
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="********"
                type="password"
              />
            </label>

            <ActionButton
              htmlType="submit"
              block
              tone="dark"
              loading={loading || submitting}
              disabled={loading || submitting}
              className="!h-12 text-base !rounded-xl shadow-sm"
            >
              Sign In
            </ActionButton>
          </form>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;

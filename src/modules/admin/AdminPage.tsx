import { ArrowLeft, BookOpen, FileText, ShieldCheck, Star, Wand2 } from 'lucide-react';
import { Link } from 'react-router-dom';

import MockBanner from '../../shared/ui/MockBanner';
import TopNav from '../../shared/ui/TopNav';

const tiles = [
  {
    title: 'Policy Packs',
    description: 'Define protocol and constraints for AI suggestions',
    icon: ShieldCheck,
    accent: 'bg-brand-blue/10 text-brand-blue',
  },
  {
    title: 'Knowledge Base',
    description: 'Upload documents for retrieval-augmented generation',
    icon: BookOpen,
    accent: 'bg-success/15 text-success',
  },
  {
    title: 'Templates',
    description: 'Manage approved message templates',
    icon: FileText,
    accent: 'bg-brand-orange/15 text-brand-orange',
  },
  {
    title: 'Reviews',
    description: 'Review and rate AI-generated messages',
    icon: Star,
    accent: 'bg-warning/15 text-warning',
  },
];

export function AdminPage() {
  return (
    <div className="min-h-screen bg-neutral-25">
      <MockBanner />
      <TopNav />
      <main className="px-4 lg:px-8 py-6">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="flex items-center gap-3 text-sm text-neutral-600">
            <Link to="/" className="inline-flex items-center gap-2 hover:text-ink">
              <ArrowLeft size={16} />
              Back to Inbox
            </Link>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-brand-orange/15 flex items-center justify-center text-brand-orange">
                <Wand2 size={20} />
              </div>
              <div>
                <h1 className="text-3xl font-display text-ink">Training Panel</h1>
                <p className="text-neutral-500 text-sm">
                  Configure policies, upload knowledge documents, manage templates, and review AI outputs.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {tiles.map((tile) => {
              const Icon = tile.icon;
              return (
                <div
                  key={tile.title}
                  className="bg-white border border-neutral-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${tile.accent}`}>
                      <Icon size={22} />
                    </div>
                    <div className="space-y-2">
                      <p className="text-lg font-semibold text-ink">{tile.title}</p>
                      <p className="text-neutral-500 text-sm">{tile.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}

export default AdminPage;

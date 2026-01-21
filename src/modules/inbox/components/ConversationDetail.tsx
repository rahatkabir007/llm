import { BadgeCheck, Sparkles, Wand2 } from 'lucide-react';
import { message as toast } from 'antd';
import { useEffect, useMemo, useState } from 'react';

import { cn } from '../../../shared/lib/cn';
import { formatRelativeTime } from '../../../shared/lib/date';
import { ConversationDetail } from '../../../shared/types/messaging';
import { ActionButton, TextArea } from '../../../shared/ui/controls';

interface ConversationDetailProps {
  detail?: ConversationDetail | null;
}

function MessageBubble({
  text,
  author,
  outbound,
  timestamp,
}: {
  text: string;
  author: string;
  outbound?: boolean;
  timestamp: string;
}) {
  return (
    <div className={cn('flex flex-col gap-1', outbound ? 'items-end' : 'items-start')}>
      <div
        className={cn(
          'max-w-3xl rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm',
          outbound ? 'bg-chat-outbound text-white' : 'bg-chat-inbound border border-neutral-100 text-neutral-800',
        )}
      >
        <p className="whitespace-pre-line">{text}</p>
      </div>
      <div className="text-xs text-neutral-500">
        {author} • {formatRelativeTime(timestamp)}
      </div>
    </div>
  );
}

function SuggestionCard({
  title,
  content,
  tone,
  confidence,
}: {
  title: string;
  content: string;
  tone: string;
  confidence: string;
}) {
  return (
    <div className="bg-white border border-neutral-100 rounded-2xl p-4 shadow-sm space-y-2">
      <div className="flex items-center gap-2">
        <Sparkles size={16} className="text-brand-blue" />
        <p className="text-sm font-semibold text-ink">{title}</p>
        <span className="text-[11px] px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-600">
          {tone}
        </span>
        <span className="text-[11px] px-2 py-0.5 rounded-full bg-brand-blue/10 text-brand-blue">
          {confidence}
        </span>
      </div>
      <p className="text-sm text-neutral-700 whitespace-pre-line">{content}</p>
      <div className="flex items-center gap-3 text-xs">
        <button type="button" className="inline-flex items-center gap-1 text-brand-blue font-semibold">
          Why?
        </button>
        <button type="button" className="text-neutral-500 hover:text-ink">Edit Guidance</button>
        <button type="button" className="text-neutral-500 hover:text-ink">Regenerate</button>
      </div>
    </div>
  );
}

function SuggestionPane({
  summary,
  suggestions,
}: {
  summary: string;
  suggestions: ConversationDetail['aiContent']['suggestions'];
}) {
  return (
    <div className="space-y-3">
      <div className="bg-brand-blue/5 border border-brand-blue/15 rounded-2xl p-4">
        <p className="text-sm font-semibold text-brand-blue">Summary</p>
        <p className="text-sm text-brand-blue mt-1">{summary}</p>
      </div>
      <div className="space-y-3">
        <p className="text-sm font-semibold text-neutral-700">Suggestions</p>
        {suggestions.map((suggestion) => (
          <SuggestionCard
            key={suggestion.id}
            title={suggestion.title}
            content={suggestion.content}
            tone={suggestion.tone}
            confidence={suggestion.confidence}
          />
        ))}
      </div>
    </div>
  );
}

export function ConversationDetailView({ detail }: ConversationDetailProps) {
  const [activeTab, setActiveTab] = useState<'ai' | 'manual'>('ai');
  const [draft, setDraft] = useState('');

  useEffect(() => {
    setDraft(detail?.aiContent?.draft || '');
  }, [detail?.aiContent?.draft]);

  useEffect(() => {
    setActiveTab('ai');
  }, [detail?.conversation.id]);

  const headerLabel = useMemo(() => {
    if (!detail) return '';
    const waitingText = detail.conversation.waitingOn === 'rep' ? 'waiting on rep' : 'waiting on customer';
    return `${detail.conversation.channel.toUpperCase()} • ${waitingText}`;
  }, [detail]);

  if (!detail) {
    return (
      <div className="flex-1 flex items-center justify-center text-neutral-500">
        Select a conversation to get started
      </div>
    );
  }

  const sendDraft = () => {
    toast.success('Message sent (mock)');
  };

  return (
    <section className="flex-1 flex flex-col bg-white">
      <header className="px-6 py-4 border-b border-neutral-100">
        <p className="text-lg font-semibold text-ink">{detail.conversation.contactName}</p>
        <p className="text-sm text-neutral-500 mt-1">{headerLabel}</p>
      </header>

      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6 bg-white">
        {detail.messages.map((msg) => (
          <MessageBubble
            key={msg.id}
            text={msg.body}
            author={msg.authorName}
            outbound={msg.sender === 'agent'}
            timestamp={msg.timestamp}
          />
        ))}
      </div>

      <div className="border-t border-neutral-100">
        <div className="flex border-b border-neutral-100">
          <button
            type="button"
            className={cn(
              'flex-1 text-center py-3 text-sm font-semibold border-b-2',
              activeTab === 'ai'
                ? 'border-brand-blue text-brand-blue'
                : 'border-transparent text-neutral-500',
            )}
            onClick={() => setActiveTab('ai')}
          >
            AI Suggestions
          </button>
          <button
            type="button"
            className={cn(
              'flex-1 text-center py-3 text-sm font-semibold border-b-2',
              activeTab === 'manual'
                ? 'border-brand-blue text-brand-blue'
                : 'border-transparent text-neutral-500',
            )}
            onClick={() => setActiveTab('manual')}
          >
            Write Manually
          </button>
        </div>

        <div className="p-4 space-y-3 bg-neutral-50">
          <div className="flex items-center gap-3 text-xs text-neutral-600">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-100 text-neutral-700">
              <BadgeCheck size={14} className="text-success" />
              Consent gating on
            </div>
            <span className="text-neutral-500">AI suggestions require review before sending</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button className="text-xs px-3 py-1.5 rounded-full bg-neutral-100 text-neutral-700">Ask Question</button>
            <button className="text-xs px-3 py-1.5 rounded-full bg-neutral-100 text-neutral-700">Share Resource</button>
            <button className="text-xs px-3 py-1.5 rounded-full bg-neutral-100 text-neutral-700">Schedule Call</button>
            <button className="text-xs px-3 py-1.5 rounded-full bg-neutral-100 text-neutral-700">Escalate</button>
          </div>

          {activeTab === 'ai' && (
            <SuggestionPane summary={detail.aiContent.summary} suggestions={detail.aiContent.suggestions} />
          )}

          {activeTab === 'manual' && (
            <div className="bg-white border border-neutral-100 rounded-2xl p-4 shadow-sm">
              <p className="text-sm font-semibold text-neutral-700 mb-2">Write a response</p>
              <TextArea
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Type your reply..."
                className="!min-h-[140px]"
              />
            </div>
          )}

          {activeTab === 'ai' && (
            <div className="bg-white border border-neutral-100 rounded-2xl shadow-sm">
              <div className="flex items-center gap-2 px-4 py-2 border-b border-neutral-100 text-sm text-brand-blue">
                <BadgeCheck size={16} />
                <span>Draft generated — review before sending</span>
              </div>
              <div className="p-4">
                <TextArea
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  className="!min-h-[160px]"
                />
              </div>
            </div>
          )}

          <div className="bg-black text-white rounded-2xl px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm">
              <Wand2 size={16} />
              <span>Send Message</span>
            </div>
            <ActionButton tone="primary" onClick={sendDraft} className="!bg-white !text-black !border-white">
              Send
            </ActionButton>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ConversationDetailView;

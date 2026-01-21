import { Settings2, Mail, MessageSquare } from 'lucide-react';
import { useMemo, useState } from 'react';

import { cn } from '../../../shared/lib/cn';
import { formatRelativeTime } from '../../../shared/lib/date';
import { Conversation } from '../../../shared/types/messaging';
import { SearchInput } from '../../../shared/ui/controls';

interface ConversationListProps {
  conversations: Conversation[];
  activeId?: string;
  onSelect: (conversationId: string) => void;
}

function ChannelIcon({ channel }: { channel: Conversation['channel'] }) {
  if (channel === 'sms') return <MessageSquare size={14} />;
  return <Mail size={14} />;
}

function ConversationRow({
  conversation,
  active,
  onClick,
}: {
  conversation: Conversation;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'w-full text-left px-4 py-3 border-b border-neutral-100 hover:bg-neutral-50 transition-colors',
        active && 'bg-brand-blue/5 border-l-4 border-l-brand-blue',
      )}
    >
      <div className="flex items-center justify-between">
        <p className="font-semibold text-ink">{conversation.contactName}</p>
        <p className="text-xs text-neutral-500">{formatRelativeTime(conversation.lastMessageAt)}</p>
      </div>
      <div className="flex items-center gap-2 text-xs text-neutral-500 mt-0.5">
        <ChannelIcon channel={conversation.channel} />
        <span className="uppercase tracking-wide">{conversation.channel}</span>
        <span className="text-[10px] px-2 py-0.5 rounded-full bg-brand-blue text-white ml-auto">
          {conversation.unreadCount}
        </span>
      </div>
      <p className="text-sm text-neutral-600 mt-2 truncate">{conversation.preview}</p>
    </button>
  );
}

export function ConversationList({ conversations, activeId, onSelect }: ConversationListProps) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    if (!query) return conversations;
    return conversations.filter((conv) =>
      conv.contactName.toLowerCase().includes(query.trim().toLowerCase()),
    );
  }, [conversations, query]);

  return (
    <aside className="w-full md:w-80 lg:w-96 border-r border-neutral-100 bg-white">
      <div className="p-4 flex items-center gap-2">
        <SearchInput
          placeholder="Search... (Ctrl+K)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button
          type="button"
          className="w-10 h-10 flex items-center justify-center rounded-xl border border-neutral-200 text-neutral-500 hover:text-ink hover:border-neutral-300"
        >
          <Settings2 size={16} />
        </button>
      </div>
      <div className="divide-y divide-neutral-100">
        {filtered.map((conversation) => (
          <ConversationRow
            key={conversation.id}
            conversation={conversation}
            active={conversation.id === activeId}
            onClick={() => onSelect(conversation.id)}
          />
        ))}
        {!filtered.length && <p className="p-4 text-sm text-neutral-500">No conversations found.</p>}
      </div>
    </aside>
  );
}

export default ConversationList;

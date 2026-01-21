import { useEffect, useState } from 'react';

import MockBanner from '../../shared/ui/MockBanner';
import TopNav from '../../shared/ui/TopNav';
import ConversationDetailView from './components/ConversationDetail';
import ConversationList from './components/ConversationList';
import { inboxApi } from './inboxApi';
import { Conversation, ConversationDetail } from '../../shared/types/messaging';

export function InboxPage() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConversationId, setActiveConversationId] = useState<string | undefined>();
  const [detail, setDetail] = useState<ConversationDetail | null>(null);
  const [loadingDetail, setLoadingDetail] = useState(false);

  useEffect(() => {
    inboxApi
      .fetchConversations()
      .then((data) => {
        setConversations(data.items);
        if (data.items.length) {
          setActiveConversationId((current) => current || data.items[0].id);
        }
      })
      .catch((error) => console.error(error));
  }, []);

  useEffect(() => {
    if (!activeConversationId) return;
    setLoadingDetail(true);
    setDetail(null);
    inboxApi
      .fetchConversationDetail(activeConversationId)
      .then((data) => setDetail(data.detail))
      .catch((error) => console.error(error))
      .finally(() => setLoadingDetail(false));
  }, [activeConversationId]);

  return (
    <div className="min-h-screen bg-neutral-25 flex flex-col">
      <MockBanner />
      <TopNav />
      <div className="flex flex-1 border-t border-neutral-100">
        <ConversationList
          conversations={conversations}
          activeId={activeConversationId}
          onSelect={(id) => setActiveConversationId(id)}
        />
        <div className="flex-1 relative">
          {loadingDetail && (
            <div className="absolute inset-0 flex items-center justify-center bg-white/60 z-10">
              <div className="w-10 h-10 rounded-full border-4 border-brand-blue/30 border-t-brand-blue animate-spin" />
            </div>
          )}
          <ConversationDetailView detail={detail} />
        </div>
      </div>
    </div>
  );
}

export default InboxPage;

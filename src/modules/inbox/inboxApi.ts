import {
  conversationDetailResponseSchema,
  conversationListSchema,
} from '../../shared/types/messaging';
import { apiRequest } from '../../shared/lib/apiClient';

export const inboxApi = {
  fetchConversations: () => apiRequest('/conversations', conversationListSchema),
  fetchConversationDetail: (conversationId: string) =>
    apiRequest(`/conversations/${conversationId}`, conversationDetailResponseSchema),
};

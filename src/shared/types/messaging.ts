import { z } from 'zod';

export const userSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string(),
  role: z.string().optional(),
  initials: z.string().min(2).max(3),
  avatarColor: z.string().default('#1f64ff'),
});

export const sessionSchema = z.object({
  user: userSchema,
});

export const conversationSchema = z.object({
  id: z.string(),
  contactName: z.string(),
  channel: z.enum(['email', 'sms']),
  preview: z.string(),
  lastMessageAt: z.string(),
  unreadCount: z.number().int().nonnegative(),
  status: z.enum(['waiting', 'replied', 'closed']).default('waiting'),
  waitingOn: z.enum(['rep', 'customer']).default('rep'),
});

export const conversationListSchema = z.object({
  items: z.array(conversationSchema),
});

export const messageSchema = z.object({
  id: z.string(),
  conversationId: z.string(),
  sender: z.enum(['contact', 'agent']),
  authorName: z.string(),
  body: z.string(),
  timestamp: z.string(),
});

export const suggestionSchema = z.object({
  id: z.string(),
  title: z.string(),
  content: z.string(),
  tone: z.enum(['friendly', 'neutral', 'formal']).default('neutral'),
  style: z.enum(['template', 'guidance', 'draft', 'summary']).default('template'),
  confidence: z.enum(['low', 'medium', 'high']).default('medium'),
  reason: z.string().optional(),
});

export const aiContentSchema = z.object({
  summary: z.string(),
  suggestions: z.array(suggestionSchema),
  draft: z.string(),
  guidanceEditable: z.boolean().default(true),
});

export const conversationDetailSchema = z.object({
  conversation: conversationSchema,
  messages: z.array(messageSchema),
  aiContent: aiContentSchema,
});

export const conversationDetailResponseSchema = z.object({
  detail: conversationDetailSchema,
});

export type User = z.infer<typeof userSchema>;
export type Conversation = z.infer<typeof conversationSchema>;
export type Message = z.infer<typeof messageSchema>;
export type Suggestion = z.infer<typeof suggestionSchema>;
export type AIContent = z.infer<typeof aiContentSchema>;
export type ConversationDetail = z.infer<typeof conversationDetailSchema>;

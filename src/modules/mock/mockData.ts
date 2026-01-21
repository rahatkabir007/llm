import { AIContent, Conversation, ConversationDetail, Message, User } from '../../shared/types/messaging';

const minutesAgo = (minutes: number) => new Date(Date.now() - minutes * 60 * 1000).toISOString();
const hoursAgo = (hours: number) => new Date(Date.now() - hours * 60 * 60 * 1000).toISOString();
const daysAgo = (days: number) => new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();

export const mockUser: User = {
  id: 'user-sarah',
  name: 'Sarah Chen',
  email: 'sarah.chen@example.com',
  role: 'Admissions Rep',
  initials: 'SC',
  avatarColor: '#1f64ff',
};

export const mockConversations: Conversation[] = [
  {
    id: 'conv-emily',
    contactName: 'Emily Johnson',
    channel: 'email',
    preview: 'Thanks! I also wanted to ask about financial aid options. My family income is below $60k per year.',
    lastMessageAt: minutesAgo(38),
    unreadCount: 1,
    status: 'waiting',
    waitingOn: 'rep',
  },
  {
    id: 'conv-michael',
    contactName: 'Michael Brown',
    channel: 'email',
    preview: 'Do you have evening program options for working students?',
    lastMessageAt: hoursAgo(1),
    unreadCount: 2,
    status: 'waiting',
    waitingOn: 'rep',
  },
  {
    id: 'conv-lisa',
    contactName: 'Lisa Anderson',
    channel: 'sms',
    preview: 'What documents do I need to submit transcripts?',
    lastMessageAt: hoursAgo(2),
    unreadCount: 1,
    status: 'waiting',
    waitingOn: 'rep',
  },
  {
    id: 'conv-david',
    contactName: 'David Kim',
    channel: 'email',
    preview: 'Following up on my application status for CS.',
    lastMessageAt: hoursAgo(5),
    unreadCount: 0,
    status: 'waiting',
    waitingOn: 'rep',
  },
  {
    id: 'conv-rachel',
    contactName: 'Rachel Martinez',
    channel: 'email',
    preview: 'Can you explain the difference between merit and need scholarships?',
    lastMessageAt: hoursAgo(8),
    unreadCount: 1,
    status: 'waiting',
    waitingOn: 'rep',
  },
  {
    id: 'conv-james',
    contactName: 'James Wilson',
    channel: 'email',
    preview: 'I need help finding housing resources nearby.',
    lastMessageAt: daysAgo(3),
    unreadCount: 0,
    status: 'waiting',
    waitingOn: 'rep',
  },
];

const emilyMessages: Message[] = [
  {
    id: 'msg-1',
    conversationId: 'conv-emily',
    sender: 'contact',
    authorName: 'Emily Johnson',
    body: "Hi! I'm really interested in the Computer Science program at your university. Can you tell me more about the admission requirements and deadlines?",
    timestamp: hoursAgo(3),
  },
  {
    id: 'msg-2',
    conversationId: 'conv-emily',
    sender: 'agent',
    authorName: 'Sarah Chen',
    body: "Hello Emily! Thank you for your interest in our Computer Science program. I'd be happy to help! For Fall 2024 admission, the application deadline is January 15th.\n\nBest regards,\nSarah Chen",
    timestamp: hoursAgo(2.8),
  },
  {
    id: 'msg-3',
    conversationId: 'conv-emily',
    sender: 'contact',
    authorName: 'Emily Johnson',
    body: "Thanks! I also wanted to ask about financial aid options. My family income is below $60k per year.",
    timestamp: hoursAgo(2.1),
  },
];

const emilyAiContent: AIContent = {
  summary: 'Emily Johnson asking about prospective-student',
  suggestions: [
    {
      id: 'sug-template',
      title: 'Template-Based',
      content:
        "Hi Emily Johnson! I'm glad you asked about financial aid options. Based on your situation, you may qualify for:\n- Promise Program (full tuition for families under $65k/year)\n- Presidential Scholarship (merit-based)\n- Department-specific scholarships\nI can connect you with our financial aid office to create a personalized package. Would that be helpful?\n\nBest regards,\nSarah Chen",
      tone: 'friendly',
      style: 'template',
      confidence: 'medium',
      reason: 'Financial aid guidance',
    },
    {
      id: 'sug-guidance',
      title: 'Guidance-Informed',
      content:
        "Hi Emily Johnson! Current application deadline is January 15. Early decision is November 1. I want to provide both dates. Let me know if you have questions! Best regards, Sarah Chen Admissions Representative",
      tone: 'neutral',
      style: 'guidance',
      confidence: 'medium',
      reason: 'Share timelines with prospect',
    },
  ],
  draft:
    "Hi Emily Johnson! I'm glad you asked about financial aid options. Based on your situation, you may qualify for:\n\n- Promise Program (full tuition for families under $65k/year)\n- Presidential Scholarship (merit-based)\n- Department-specific scholarships\n\nI can connect you with our financial aid office to create a personalized package. Would that be helpful?\n\nBest regards,\nSarah Chen",
  guidanceEditable: true,
};

const makeGenericDetail = (conversationId: string, contactName: string, topic: string): { messages: Message[]; aiContent: AIContent } => {
  const baseMessages: Message[] = [
    {
      id: `${conversationId}-m1`,
      conversationId,
      sender: 'contact',
      authorName: contactName,
      body: `Hi! I had a quick question about ${topic}.`,
      timestamp: hoursAgo(6),
    },
    {
      id: `${conversationId}-m2`,
      conversationId,
      sender: 'contact',
      authorName: contactName,
      body: `Could you share the next steps?`,
      timestamp: hoursAgo(5.5),
    },
  ];

  const aiContent: AIContent = {
    summary: `${contactName} asking about ${topic}`,
    suggestions: [
      {
        id: `${conversationId}-template`,
        title: 'Quick Draft',
        content: `Hi ${contactName}! Thanks for reaching out about ${topic}. I'd be happy to help and can share a brief next-step guide. Would you like me to send that over?`,
        tone: 'friendly',
        style: 'template',
        confidence: 'medium',
      },
      {
        id: `${conversationId}-guidance`,
        title: 'Guided Reply',
        content: `Hi ${contactName}, appreciate your question regarding ${topic}. I can summarize options and set up a short call if helpful.`,
        tone: 'neutral',
        style: 'guidance',
        confidence: 'medium',
      },
    ],
    draft: `Hi ${contactName}! Thanks for your note about ${topic}. I can share a quick overview and connect you with the right team member. Should I proceed?`,
    guidanceEditable: true,
  };

  return { messages: baseMessages, aiContent };
};

export const mockConversationDetails: Record<string, ConversationDetail> = {
  'conv-emily': {
    conversation: mockConversations[0],
    messages: emilyMessages,
    aiContent: emilyAiContent,
  },
  'conv-michael': {
    conversation: mockConversations[1],
    ...makeGenericDetail('conv-michael', 'Michael Brown', 'evening program options'),
  },
  'conv-lisa': {
    conversation: mockConversations[2],
    ...makeGenericDetail('conv-lisa', 'Lisa Anderson', 'transcript submissions'),
  },
  'conv-david': {
    conversation: mockConversations[3],
    ...makeGenericDetail('conv-david', 'David Kim', 'application status'),
  },
  'conv-rachel': {
    conversation: mockConversations[4],
    ...makeGenericDetail('conv-rachel', 'Rachel Martinez', 'scholarship differences'),
  },
  'conv-james': {
    conversation: mockConversations[5],
    ...makeGenericDetail('conv-james', 'James Wilson', 'housing resources'),
  },
};

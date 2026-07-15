import { useState } from 'react';
import { tickets as initialTickets } from '../data/mockData';

export function useTickets(onNewNotification) {
  const [tickets, setTickets] = useState(initialTickets);
  const [selectedId, setSelectedId] = useState(initialTickets[0].id);

  const selectedTicket = tickets.find((t) => t.id === selectedId);

  const sendMessage = (ticketId, text) => {
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    // Add Agent's message
    setTickets((prev) =>
      prev.map((t) =>
        t.id === ticketId
          ? {
              ...t,
              messages: [
                ...t.messages,
                { id: Date.now(), from: 'agent', text, time: now },
              ],
            }
          : t
      )
    );

    // Find ticket info for simulation
    const ticketObj = tickets.find((t) => t.id === ticketId);
    if (!ticketObj) return;

    // Simulate User reply after 4 seconds
    setTimeout(() => {
      const userReplies = {
        'Agent': 'Thanks. Will the agent call me today, or should I try to phone them again?',
        'Payment': 'Okay. If the payment went through, will I get an email receipt?',
        'Listing': 'Got it. Can you help me upload 3 more photos of the kitchen?',
        'Refund': 'Thanks for checking. How long does the bank transfer usually take?',
        'default': 'Thank you. Let me know when you have more information.'
      };

      const category = ticketObj.category;
      const userReplyText = userReplies[category] || userReplies['default'];
      const replyTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

      setTickets((prev) =>
        prev.map((t) =>
          t.id === ticketId
            ? {
                ...t,
                messages: [
                  ...t.messages,
                  { id: Date.now() + 2, from: 'user', text: userReplyText, time: replyTime },
                ],
              }
            : t
        )
      );

      // Trigger notification for incoming user message
      onNewNotification?.(`User ${ticketObj.user.name} sent a reply on ${ticketId}`);
    }, 4000);
  };

  const sendAdminMessage = (ticketId, text) => {
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    // Add the agent's message to the admin log
    setTickets((prev) =>
      prev.map((t) =>
        t.id === ticketId
          ? {
              ...t,
              adminMessages: [
                ...t.adminMessages,
                { id: Date.now(), from: 'agent', text, time: now },
              ],
            }
          : t
      )
    );

    onNewNotification?.(`Escalation note sent to Admin on ${ticketId}`);

    // Find ticket info
    const ticketObj = tickets.find((t) => t.id === ticketId);

    // Simulate Admin response after 1.5s
    setTimeout(() => {
      const responses = {
        'Agent': 'Got it. I have flagged the agent for review and scheduled a compliance callback.',
        'Payment': 'Database record updated. The listing status is now corrected to "Leased".',
        'Listing': 'Approved. Let the user know the listing has been manually synchronized.',
        'Refund': 'Refund request approved. The funds should reflect in the user account within 2-3 business days.',
        'default': 'Escalation logged. I will investigate and update you shortly.'
      };

      const category = ticketObj ? ticketObj.category : 'default';
      const adminText = responses[category] || responses['default'];
      const responseTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

      setTickets((prev) =>
        prev.map((t) =>
          t.id === ticketId
            ? {
                ...t,
                adminMessages: [
                  ...t.adminMessages,
                  { id: Date.now() + 1, from: 'admin', text: adminText, time: responseTime },
                ],
              }
            : t
        )
      );

      // Trigger notification for admin response
      onNewNotification?.(`Admin responded to escalation on ${ticketId}`);
    }, 1500);
  };

  const escalateTicket = (ticketId) => {
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setTickets((prev) =>
      prev.map((t) =>
        t.id === ticketId
          ? {
              ...t,
              escalated: true,
              adminMessages: t.adminMessages.length === 0 ? [
                { id: Date.now(), from: 'agent', text: `System Escalation: Urgent assistance required for case ${t.id} (${t.subject}).`, time: now }
              ] : t.adminMessages
            }
          : t
      )
    );

    onNewNotification?.(`Ticket ${ticketId} escalated to Admin`);
  };

  const resolveTicket = (ticketId) => {
    setTickets((prev) =>
      prev.map((t) =>
        t.id === ticketId ? { ...t, status: 'resolved' } : t
      )
    );
    onNewNotification?.(`Ticket ${ticketId} resolved`);
  };

  return { 
    tickets, 
    selectedTicket, 
    selectedId, 
    setSelectedId, 
    sendMessage, 
    sendAdminMessage, 
    escalateTicket, 
    resolveTicket 
  };
}

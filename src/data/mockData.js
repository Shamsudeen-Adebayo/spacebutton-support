export const agents = [
  { id: 'a1', name: 'Agent Ola', initials: 'AO', color: 'purple', status: 'online' },
  { id: 'a2', name: 'Agent Mercy', initials: 'AM', color: 'coral', status: 'online' },
  { id: 'a3', name: 'Agent Musa', initials: 'MM', color: 'teal', status: 'offline' }
];

export const tickets = [
  {
    id: 'TK-0048',
    user: { name: 'Taiwo Ibrahim', initials: 'TI', color: 'blue' },
    subject: 'Viewing request ignored by agent',
    preview: 'The agent has not responded to my viewing request',
    status: 'urgent',
    time: '2 min ago',
    category: 'Agent',
    escalated: false,
    messages: [
      { id: 1, from: 'user', text: 'Hello, I requested a viewing 3 days ago and the agent has not replied me at all.', time: '10:04 AM' },
      { id: 2, from: 'agent', text: "Hi Taiwo! I'm sorry about that. Let me look into this for you right away.", time: '10:05 AM' },
      { id: 3, from: 'user', text: 'The listing is on Admiralty Way, Lekki. I have been trying to reach them since Wednesday.', time: '10:06 AM' },
      { id: 4, from: 'agent', text: "I can see the listing. I'll contact the agent directly and ensure they reach out to you within the hour.", time: '10:07 AM' },
      { id: 5, from: 'user', text: 'Okay thank you. Please make it fast.', time: '10:08 AM' },
    ],
    adminMessages: []
  },
  {
    id: 'TK-0047',
    user: { name: 'Ngozi Bello', initials: 'NB', color: 'amber' },
    subject: 'Payment made but listing still available',
    preview: 'I paid but my listing is still showing as available',
    status: 'open',
    time: '11 min ago',
    category: 'Payment',
    escalated: true,
    messages: [
      { id: 1, from: 'user', text: 'I completed payment yesterday but the listing is still showing as available on the app.', time: '9:50 AM' },
      { id: 2, from: 'agent', text: 'Hi Ngozi, I can see your payment came through. Let me escalate this to our listings team.', time: '9:52 AM' },
    ],
    adminMessages: [
      { id: 1, from: 'agent', text: 'Admin, user Ngozi Bello completed payment but listing is still active. Please check the database transaction status.', time: '9:55 AM' },
      { id: 2, from: 'admin', text: 'Looking into this. It appears the payment webhook was delayed. Resolving now.', time: '10:02 AM' }
    ]
  },
  {
    id: 'TK-0046',
    user: { name: 'Kunle Adebayo', initials: 'KA', color: 'teal' },
    subject: 'How to update listing photos',
    preview: 'How do I update my apartment listing photos?',
    status: 'pending',
    time: '24 min ago',
    category: 'Listing',
    escalated: false,
    messages: [
      { id: 1, from: 'user', text: 'How do I update my apartment listing photos? I cannot find the option.', time: '9:38 AM' },
    ],
    adminMessages: []
  },
  {
    id: 'TK-0045',
    user: { name: 'Fatima Musa', initials: 'FM', color: 'coral' },
    subject: 'Refund not processed',
    preview: 'Refund not processed after 5 days',
    status: 'urgent',
    time: '1h ago',
    category: 'Refund',
    escalated: false,
    messages: [
      { id: 1, from: 'user', text: 'I have been waiting 5 days for my refund. No one has contacted me.', time: '9:05 AM' },
      { id: 2, from: 'agent', text: "I'm really sorry about the delay, Fatima. I'm chasing this with our finance team now.", time: '9:10 AM' },
    ],
    adminMessages: []
  },
  {
    id: 'TK-0044',
    user: { name: 'Seun Okafor', initials: 'SO', color: 'purple' },
    subject: 'Wrong landlord contact on listing',
    preview: 'Landlord contact number on listing is wrong',
    status: 'resolved',
    time: '2h ago',
    category: 'Listing',
    escalated: false,
    messages: [
      { id: 1, from: 'user', text: 'The phone number on the Victoria Island listing is wrong. I have been calling a wrong number.', time: '8:00 AM' },
      { id: 2, from: 'agent', text: "We have updated the contact details. Thank you for flagging this, Seun!", time: '8:15 AM' },
    ],
    adminMessages: []
  },
];

export const users = [
  { id: 'usr-1', name: 'Taiwo Ibrahim', email: 'taiwo.ibrahim@example.com', initials: 'TI', color: 'blue', status: 'active', role: 'User', joined: 'May 12, 2024', os: 'Android' },
  { id: 'usr-2', name: 'Ngozi Bello', email: 'ngozi.bello@example.com', initials: 'NB', color: 'amber', status: 'active', role: 'Landlord', joined: 'Apr 28, 2024', os: 'iOS' },
  { id: 'usr-3', name: 'Kunle Adebayo', email: 'kunle.adebayo@example.com', initials: 'KA', color: 'teal', status: 'pending_verification', role: 'Landlord', joined: 'Jun 02, 2026', os: 'Android' },
  { id: 'usr-4', name: 'Fatima Musa', email: 'fatima.musa@example.com', initials: 'FM', color: 'coral', status: 'active', role: 'User', joined: 'Jan 15, 2025', os: 'Android' },
  { id: 'usr-5', name: 'Seun Okafor', email: 'seun.okafor@example.com', initials: 'SO', color: 'purple', status: 'active', role: 'User', joined: 'Feb 19, 2025', os: 'iOS' },
  { id: 'usr-6', name: 'Chidi Anozie', email: 'chidi.anozie@example.com', initials: 'CA', color: 'blue', status: 'suspended', role: 'Landlord', joined: 'Dec 03, 2023', os: 'iOS' },
  { id: 'usr-7', name: 'Amina Yusuf', email: 'amina.yusuf@example.com', initials: 'AY', color: 'teal', status: 'pending_verification', role: 'Landlord', joined: 'Jun 14, 2026', os: 'Android' },
];

export const verifications = [
  {
    id: 'v-1',
    user: { id: 'usr-3', name: 'Kunle Adebayo', email: 'kunle.adebayo@example.com', initials: 'KA', color: 'teal' },
    docType: "Driver's License",
    docNumber: 'DL-9874563-A',
    submittedAt: 'June 14, 2026',
    status: 'pending',
    docImage: 'https://images.unsplash.com/photo-1554774853-aae0a22c8aa4?w=500&auto=format&fit=crop&q=60', // Mock document ID card
    selfieImage: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=300&auto=format&fit=crop&q=60' // Mock selfie
  },
  {
    id: 'v-2',
    user: { id: 'usr-7', name: 'Amina Yusuf', email: 'amina.yusuf@example.com', initials: 'AY', color: 'teal' },
    docType: 'International Passport',
    docNumber: 'PP-A0098432',
    submittedAt: 'June 15, 2026',
    status: 'pending',
    docImage: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=500&auto=format&fit=crop&q=60', // Mock Passport
    selfieImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&auto=format&fit=crop&q=60' // Mock selfie
  },
  {
    id: 'v-3',
    user: { id: 'usr-6', name: 'Chidi Anozie', email: 'chidi.anozie@example.com', initials: 'CA', color: 'blue' },
    docType: 'NIN (National Identity Number)',
    docNumber: 'NIN-12345678901',
    submittedAt: 'June 16, 2026',
    status: 'pending',
    docImage: 'https://images.unsplash.com/photo-1628155930542-3c7a64e2c833?w=500&auto=format&fit=crop&q=60', // Mock NIN slip
    selfieImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=60'
  }
];

export const listings = [
  { id: 'lst-1', title: 'Luxury 3 Bedroom Apartment', location: 'Admiralty Way, Lekki Phase 1', price: '₦8,500,000/year', status: 'active', owner: 'Kunle Adebayo', views: 342, dateAdded: 'May 15, 2026', description: 'A fully serviced 3-bedroom luxury apartment featuring an open plan kitchen, swimming pool, and 24/7 power supply.', amenities: ['Swimming Pool', 'Gym', '24/7 Power', 'Security'], images: ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&auto=format&fit=crop&q=60', 'https://images.unsplash.com/photo-1502672260266-1c1e541890e6?w=800&auto=format&fit=crop&q=60', 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&auto=format&fit=crop&q=60', 'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&auto=format&fit=crop&q=60', 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800&auto=format&fit=crop&q=60'] },
  { id: 'lst-2', title: 'Serviced 2 Bedroom Flat', location: 'Bourdillon Road, Ikoyi', price: '₦12,000,000/year', status: 'active', owner: 'Ngozi Bello', views: 512, dateAdded: 'Apr 29, 2026', description: 'Experience luxury living in Ikoyi with this fully serviced 2 bedroom flat. Enjoy top-tier amenities and a serene environment.', amenities: ['Fitted Kitchen', 'Elevator', '24/7 Power', 'Ocean View'], images: ['https://images.unsplash.com/photo-1502672260266-1c1e541890e6?w=800&auto=format&fit=crop&q=60', 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&auto=format&fit=crop&q=60', 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&auto=format&fit=crop&q=60', 'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&auto=format&fit=crop&q=60', 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800&auto=format&fit=crop&q=60'] },
  { id: 'lst-3', title: 'Cosy Studio Apartment', location: 'Yaba, Lagos', price: '₦1,800,000/year', status: 'pending', owner: 'Kunle Adebayo', views: 0, dateAdded: 'Jun 14, 2026', description: 'Perfect for young professionals, this cosy studio comes with basic furnishings and is located close to major tech hubs.', amenities: ['Pre-paid Meter', 'Water Supply', 'Security Gate'], images: ['https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=800&auto=format&fit=crop&q=60', 'https://images.unsplash.com/photo-1502672260266-1c1e541890e6?w=800&auto=format&fit=crop&q=60', 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&auto=format&fit=crop&q=60', 'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&auto=format&fit=crop&q=60', 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800&auto=format&fit=crop&q=60'] },
  { id: 'lst-4', title: '4 Bedroom Terrace Duplex', location: 'Chevron Drive, Lekki', price: '₦6,000,000/year', status: 'flagged', owner: 'Chidi Anozie', views: 89, dateAdded: 'Mar 10, 2026', description: 'A spacious 4-bedroom terrace duplex with BQ. Ideal for large families.', amenities: ['BQ', 'Parking Space', 'Fitted Wardrobes', 'CCTV'], images: ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&auto=format&fit=crop&q=60', 'https://images.unsplash.com/photo-1502672260266-1c1e541890e6?w=800&auto=format&fit=crop&q=60', 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&auto=format&fit=crop&q=60', 'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&auto=format&fit=crop&q=60', 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800&auto=format&fit=crop&q=60'] },
  { id: 'lst-5', title: 'Spacious 5 Bedroom Detached House', location: 'Banana Island, Ikoyi', price: '₦45,000,000/year', status: 'active', owner: 'Amina Yusuf', views: 1205, dateAdded: 'Feb 20, 2026', description: 'Ultra-luxury 5-bedroom detached mansion with a private pool, cinema room, and smart home automation.', amenities: ['Private Pool', 'Cinema', 'Smart Home', '2 BQs', 'Waterfront'], images: ['https://images.unsplash.com/photo-1613490908653-b9fe56036c91?w=800&auto=format&fit=crop&q=60', 'https://images.unsplash.com/photo-1502672260266-1c1e541890e6?w=800&auto=format&fit=crop&q=60', 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&auto=format&fit=crop&q=60', 'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&auto=format&fit=crop&q=60', 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800&auto=format&fit=crop&q=60'] },
  { id: 'lst-6', title: 'Modern 1 Bedroom Mini Flat', location: 'Surulere, Lagos', price: '₦1,200,000/year', status: 'active', owner: 'Taiwo Ibrahim', views: 450, dateAdded: 'Jun 10, 2026', description: 'A neatly finished 1 bedroom mini flat in a secure and accessible neighborhood in Surulere.', amenities: ['Pre-paid Meter', 'Running Water', 'Fenced & Gated'], images: ['https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800&auto=format&fit=crop&q=60', 'https://images.unsplash.com/photo-1502672260266-1c1e541890e6?w=800&auto=format&fit=crop&q=60', 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&auto=format&fit=crop&q=60', 'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&auto=format&fit=crop&q=60', 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&auto=format&fit=crop&q=60'] },
  { id: 'lst-7', title: 'Commercial Office Space', location: 'Victoria Island, Lagos', price: '₦15,000,000/year', status: 'pending', owner: 'Ngozi Bello', views: 32, dateAdded: 'Jun 15, 2026', description: 'Premium open-plan office space measuring 200sqm in the heart of Victoria Island. Ideal for corporate headquarters.', amenities: ['Central AC', 'Elevator', 'Basement Parking', 'Fibre Optics'], images: ['https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&auto=format&fit=crop&q=60', 'https://images.unsplash.com/photo-1502672260266-1c1e541890e6?w=800&auto=format&fit=crop&q=60', 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&auto=format&fit=crop&q=60', 'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&auto=format&fit=crop&q=60', 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800&auto=format&fit=crop&q=60'] },
  { id: 'lst-8', title: 'Luxury 4 Bedroom Penthouse', location: 'Eko Atlantic City', price: '₦80,000,000/year', status: 'active', owner: 'Chidi Anozie', views: 2310, dateAdded: 'Jan 05, 2026', description: 'Experience breathtaking ocean views from this spectacular 4 bedroom penthouse. Features high-end Italian finishes.', amenities: ['Ocean View', 'Rooftop Terrace', 'Gym', 'Concierge'], images: ['https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&auto=format&fit=crop&q=60', 'https://images.unsplash.com/photo-1502672260266-1c1e541890e6?w=800&auto=format&fit=crop&q=60', 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&auto=format&fit=crop&q=60', 'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&auto=format&fit=crop&q=60', 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800&auto=format&fit=crop&q=60'] }
];

export const transactions = [
  { id: 'TX-9026', user: 'Taiwo Ibrahim', type: 'Profile Boost', amount: '₦5,000', status: 'successful', date: 'Jun 18, 2026', os: 'iOS', gateway: 'In-App Purchase' },
  { id: 'TX-9025', user: 'Amina Yusuf', type: 'Featured Listing Add-on', amount: '₦20,000', status: 'successful', date: 'Jun 17, 2026', os: 'Android', gateway: 'Paystack' },
  { id: 'TX-9024', user: 'Chidi Anozie', type: 'Refund Processed', amount: '₦150,000', status: 'successful', date: 'Jun 16, 2026', os: 'iOS', gateway: 'In-App Purchase' },
  { id: 'TX-9023', user: 'Seun Okafor', type: 'Escrow Deposit', amount: '₦1,200,000', status: 'pending', date: 'Jun 16, 2026', os: 'Android', gateway: 'Paystack' },
  { id: 'TX-9022', user: 'Ngozi Bello', type: 'Listing Subscription', amount: '₦50,000', status: 'successful', date: 'Jun 15, 2026', os: 'iOS', gateway: 'In-App Purchase' },
  { id: 'TX-9021', user: 'Kunle Adebayo', type: 'Verification Fee', amount: '₦15,000', status: 'successful', date: 'Jun 14, 2026', os: 'Android', gateway: 'Paystack' },
  { id: 'TX-9020', user: 'Fatima Musa', type: 'Rent Payment Hold', amount: '₦3,500,000', status: 'successful', date: 'Jun 11, 2026', os: 'Android', gateway: 'Paystack' },
  { id: 'TX-9019', user: 'Chidi Anozie', type: 'Premium Agent Pack', amount: '₦150,000', status: 'failed', date: 'Jun 08, 2026', os: 'iOS', gateway: 'In-App Purchase' },
  { id: 'TX-9018', user: 'Taiwo Ibrahim', type: 'Agent Subscription', amount: '₦30,000', status: 'successful', date: 'Jun 07, 2026', os: 'Android', gateway: 'Paystack' },
  { id: 'TX-9017', user: 'Seun Okafor', type: 'Listing Renewal', amount: '₦10,000', status: 'successful', date: 'Jun 05, 2026', os: 'iOS', gateway: 'In-App Purchase' }
];

export const reviews = [
  { id: 'rev-1', user: 'Taiwo Ibrahim', target: 'Agent Ola', rating: 4.8, text: 'Very professional, helped secure viewing quickly.', date: 'Jun 12, 2026', status: 'approved' },
  { id: 'rev-2', user: 'Fatima Musa', target: 'Lekki Apartment', rating: 3.5, text: 'Place is okay, but power supply is irregular.', date: 'Jun 05, 2026', status: 'approved' },
  { id: 'rev-3', user: 'Chidi Anozie', target: 'Agent Ola', rating: 1.0, text: 'Worst support ever, did not answer my questions.', date: 'May 29, 2026', status: 'flagged' }
];

export const userReports = [
  { id: 'rep-1', reportedUser: 'Chidi Anozie', reporter: 'Seun Okafor', reason: 'Misleading listing details and unreachable number', date: 'Jun 10, 2026', status: 'pending' },
  { id: 'rep-2', reportedUser: 'Taiwo Ibrahim', reporter: 'Agent Ola', reason: 'Abusive language in support chat', date: 'May 18, 2026', status: 'resolved' }
];

export const metrics = [
  { label: 'Total Users', value: '4', sub: '+1 from last week', trend: 'up' },
  { label: 'Active Listings', value: '1', sub: '+0 this month', trend: 'up' },
  { label: 'Pending Verifications', value: '2', sub: 'Action required', trend: 'up' },
  { label: 'Suspended Users', value: '1', sub: 'No change', trend: 'down' }
];

export const categoryData = {
  labels: ['Agent', 'Payment', 'Listing', 'Refund'],
  values: [9, 7, 5, 3],
};

export const trendData = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  values: [8, 12, 9, 14, 18, 11, 7],
};

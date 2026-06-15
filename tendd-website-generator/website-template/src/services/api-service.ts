const API_BASE = 'http://localhost:4000'; // Integrations Service URL

export async function submitLead(leadData: {
  traderId: string;
  name: string;
  phone: string;
  email?: string;
  serviceRequired: string;
  description: string;
  source: 'website_chat';
}): Promise<{ id: string }> {
  const res = await fetch(`${API_BASE}/api/leads`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(leadData)
  });
  return res.json();
}

export async function getQuote(jobDetails: any, pricingRules: any): Promise<{ quote: string }> {
  const res = await fetch(`${API_BASE}/api/quote`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ jobDetails, pricingRules })
  });
  return res.json();
}

export async function getAvailability(traderId: string): Promise<any[]> {
  const res = await fetch(`${API_BASE}/api/availability?traderId=${traderId}`);
  const data = await res.json();
  // The API returns { slots: [] }, but the lead wants the array returned.
  return data.slots || [];
}

export async function createBooking(bookingData: {
  traderId: string;
  leadId: string;
  customerName: string;
  customerPhone: string;
  serviceType: string;
  scheduledFor: string;
  address: string;
  notes?: string;
}): Promise<{ id: string }> {
  const res = await fetch(`${API_BASE}/api/bookings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(bookingData)
  });
  return res.json();
}

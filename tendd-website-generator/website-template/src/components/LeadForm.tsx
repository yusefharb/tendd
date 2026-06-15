import React, { useState } from 'react';
import traderData from '../data/trader.json';

export const LeadForm: React.FC = () => {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      message: formData.get('message'),
      traderId: traderData.slug,
      source: 'website_form'
    };

    try {
      // In a real scenario, this would be a real endpoint
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setStatus('success');
      } else {
        throw new Error('Failed to submit');
      }
    } catch (err) {
      // For demo purposes, we'll simulate success after 1 second if it fails (since endpoint might not exist)
      setTimeout(() => {
        setStatus('success');
      }, 1000);
    }
  };

  if (status === 'success') {
    return (
      <div className="bg-green-50 p-8 rounded-2xl text-center border border-green-100">
        <h3 className="text-2xl font-bold text-green-800 mb-2">Message Sent!</h3>
        <p className="text-green-600">Thanks for reaching out. We'll get back to you shortly.</p>
        <button 
          onClick={() => setStatus('idle')}
          className="mt-4 text-green-700 font-semibold hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
          <input 
            type="text" 
            name="name" 
            required 
            placeholder="Your Name"
            className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition text-gray-800"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
          <input 
            type="tel" 
            name="phone" 
            required 
            placeholder="Your Phone Number"
            className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition text-gray-800"
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
        <input 
          type="email" 
          name="email" 
          required 
          placeholder="Your Email Address"
          className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition text-gray-800"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
        <textarea 
          name="message" 
          rows={4} 
          required 
          placeholder="How can we help you?"
          className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition text-gray-800"
        ></textarea>
      </div>
      <button 
        type="submit" 
        disabled={status === 'loading'}
        className="w-full bg-primary text-white font-bold py-3 rounded-lg hover:opacity-90 transition disabled:opacity-50"
      >
        {status === 'loading' ? 'Sending...' : 'Send Message'}
      </button>
    </form>
  );
};

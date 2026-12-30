'use client';

import { useState } from 'react';

export default function RequestForm() {
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    try {
      const res = await fetch('/api/requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setStatus('Request received. We will match you with a licensed provider soon.');
        form.reset();
      } else {
        setStatus('Error submitting. Please try again.');
      }
    } catch {
      setStatus('Network issue.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium">Name</label>
        <input name="name" required className="mt-1 w-full border rounded px-3 py-2" />
      </div>
      <div>
        <label className="block text-sm font-medium">Email or Phone</label>
        <input name="contact" required className="mt-1 w-full border rounded px-3 py-2" />
      </div>
      <div>
        <label className="block text-sm font-medium">State / County (rural area)</label>
        <input name="location" required placeholder="e.g. Eastern Kentucky" className="mt-1 w-full border rounded px-3 py-2" />
      </div>
      <div>
        <label className="block text-sm font-medium">What you need help with</label>
        <select name="need" className="mt-1 w-full border rounded px-3 py-2">
          <option>Anxiety / Depression</option>
          <option>Trauma / PTSD</option>
          <option>Youth / Adolescent</option>
          <option>Substance Use</option>
          <option>General counseling</option>
          <option>Other</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium">Insurance or cash-pay?</label>
        <select name="payment" className="mt-1 w-full border rounded px-3 py-2">
          <option>Cash-pay / Self-pay</option>
          <option>Insurance (will verify)</option>
          <option>Not sure</option>
        </select>
      </div>
      <button type="submit" disabled={loading} className="bg-teal-600 text-white px-6 py-3 rounded font-medium hover:bg-teal-700">
        {loading ? 'Sending...' : 'Request Provider Match'}
      </button>
      {status && <p className="text-teal-700 font-medium">{status}</p>}
    </form>
  );
}

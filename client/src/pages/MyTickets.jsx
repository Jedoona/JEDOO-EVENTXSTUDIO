import { useEffect, useState } from 'react';
import API from '../api';
import { useAuth } from '../state/auth';

export default function MyTickets() {
  const { user } = useAuth();
  const [email, setEmail] = useState(user?.email || '');
  const [tickets, setTickets] = useState([]);

  const load = async () => {
  const token = localStorage.getItem('token');
  if (token && user) {
    let { data } = await API.get('/tickets/my');
    if (!data.length && user.email) {
      // fallback to email search if no tickets by userId
      const res = await API.get(`/tickets/email/${user.email}`);
      data = res.data;
    }
    setTickets(data);
    return;
  }
  if (email) {
    const { data } = await API.get(`/tickets/email/${email}`);
    setTickets(data);
  }
};

  useEffect(() => { load(); }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>My Tickets</h2>
      {!user && (
        <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
          <input type="email" placeholder="Your email" value={email} onChange={(e)=>setEmail(e.target.value)} />
          <button onClick={load}>Load by email</button>
        </div>
      )}
      <ul>
        {tickets.map(t => (
          <li key={t._id} style={{ marginBottom: 10 }}>
            <strong>{t.eventId?.title}</strong> — seat #{t.seatNumber} — {new Date(t.createdAt).toLocaleString()}
            <details>
              <summary>QR payload</summary>
              <code style={{ display: 'block', whiteSpace: 'pre-wrap' }}>{t.qrPayload}</code>
            </details>
          </li>
        ))}
      </ul>
    </div>
  );
}
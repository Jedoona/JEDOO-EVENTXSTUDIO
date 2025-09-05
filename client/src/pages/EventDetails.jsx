import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import API from '../api';
import { useAuth } from '../state/auth';

export default function EventDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const [ev, setEv] = useState(null);
  const [email, setEmail] = useState(user?.email || '');
  const [msg, setMsg] = useState('');

  useEffect(() => {
    API.get(`/events/${id}`).then(res => setEv(res.data));
  }, [id]);

  const book = async () => {
    setMsg('');
    const { data } = await API.post(`/events/${id}/book`, { email });
    setMsg(`Booked seat #${data.ticket.seatNumber}`);
  };

  if (!ev) return <div style={{ padding: 20 }}>Loading...</div>;
  const remaining = ev.totalSeats - ev.bookedSeats;

  return (
    <div style={{ padding: 20 }}>
      <h2>{ev.title}</h2>
      <p>{ev.description}</p>
      <p>Venue: {ev.venue}</p>
      <p>Date: {new Date(ev.date).toLocaleString()}</p>
      <p>Price: SAR {ev.price}</p>
      <p>Seats: {remaining} left</p>
      <div style={{ display: 'flex', gap: 8 }}>
        <input type="email" placeholder="Your email" value={email} onChange={(e)=>setEmail(e.target.value)} />
        <button disabled={!email || remaining <= 0} onClick={book}>Book ticket</button>
      </div>
      {msg && <div style={{ marginTop: 10 }}>{msg}</div>}
    </div>
  );
}
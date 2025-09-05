import { useEffect, useState } from 'react';
import API from '../api';

export default function AdminEvents() {
  const empty = { title:'', description:'', date:'', venue:'', price:0, totalSeats:0 };
  const [list, setList] = useState([]);
  const [form, setForm] = useState(empty);
  const [editing, setEditing] = useState(null);

  const load = async () => {
    const { data } = await API.get('/events');
    setList(data);
  };
  useEffect(() => { load(); }, []);

  const save = async (e) => {
    e.preventDefault();
    if (editing) {
      await API.put(`/events/${editing}`, form);
    } else {
      await API.post('/events', form);
    }
    setForm(empty); setEditing(null);
    await load();
  };

  const edit = (ev) => {
    setForm({
      title: ev.title,
      description: ev.description || '',
      date: ev.date?.slice(0,16),
      venue: ev.venue,
      price: ev.price,
      totalSeats: ev.totalSeats
    });
    setEditing(ev._id);
  };

  const del = async (id) => {
    await API.delete(`/events/${id}`);
    await load();
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Manage Events</h2>
      <form onSubmit={save} style={{ display:'grid', gap:8, marginBottom: 16 }}>
        <input placeholder="Title" value={form.title} onChange={(e)=>setForm({...form,title:e.target.value})} required />
        <textarea placeholder="Description" value={form.description} onChange={(e)=>setForm({...form,description:e.target.value})} />
        <input type="datetime-local" value={form.date} onChange={(e)=>setForm({...form,date:e.target.value})} required />
        <input placeholder="Venue" value={form.venue} onChange={(e)=>setForm({...form,venue:e.target.value})} required />
        <input type="number" placeholder="Price" value={form.price} onChange={(e)=>setForm({...form,price:+e.target.value})} required />
        <input type="number" placeholder="Total seats" value={form.totalSeats} onChange={(e)=>setForm({...form,totalSeats:+e.target.value})} required />
        <button>{editing ? 'Update' : 'Create'}</button>
      </form>

      <ul>
        {list.map(ev => (
          <li key={ev._id} style={{ marginBottom: 10 }}>
            <strong>{ev.title}</strong> — {ev.venue} — {new Date(ev.date).toLocaleString()} — SAR {ev.price} — Seats {ev.bookedSeats}/{ev.totalSeats}
            <div style={{ display:'inline-flex', gap:8, marginLeft: 10 }}>
              <button onClick={() => edit(ev)}>Edit</button>
              <button onClick={() => del(ev._id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
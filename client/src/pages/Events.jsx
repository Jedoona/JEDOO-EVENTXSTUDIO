import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../api';
import './Events.css';

export default function Events() {
  const [list, setList] = useState([]);
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('upcoming');

  const load = async () => {
    const { data } = await API.get('/events', { params: { q, status } });
    setList(data);
  };
  useEffect(() => { load(); }, []);

  return (
    <div className="events-wrap container">
      <header className="events-head">
        <h2>Explore events</h2>
        <div className="row">
          <input placeholder="Search" value={q} onChange={(e)=>setQ(e.target.value)} />
          <select value={status} onChange={(e)=>setStatus(e.target.value)}>
            <option value="">All</option>
            <option value="upcoming">Upcoming</option>
            <option value="closed">Closed</option>
          </select>
          <button className="btn btn-pill btn-cta" onClick={load}>Filter</button>
        </div>
      </header>

      <div className="events-grid">
        {list.map(ev => (
          <article key={ev._id} className="ev-card">
            <div className="ev-top">
              <span className="ev-badge chip">{new Date(ev.date).toLocaleDateString()}</span>
              <h3 className="ev-title">{ev.title}</h3>
              <p className="muted">{ev.venue}</p>
            </div>

            <div className="ev-bottom">
              <div className="ev-price">
                <span className="muted">From</span>
                <strong>SAR {ev.price}</strong>
              </div>
              <Link to={`/events/${ev._id}`} className="btn btn-glass btn-pill">
                View details
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
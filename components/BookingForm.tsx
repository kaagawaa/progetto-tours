'use client';

import { useMemo, useState } from 'react';
import { calculatePrice, getLocaleData, getTimeSlots } from '@/lib/site';

export function BookingForm({ locale }: { locale: string }) {
  const content = getLocaleData(locale).booking;
  const slots = useMemo(() => getTimeSlots(), []);
  const [passengers, setPassengers] = useState(2);
  const [hours, setHours] = useState(2);
  const [pickup, setPickup] = useState('yes');
  const total = calculatePrice(passengers, hours);
  const defaultMeeting = 'Via Tunisi 5A, Rome';

  return (
    <form className="booking-shell" action={`/${locale}/api/create-checkout`} method="post">
      <div className="booking-grid">
        <label className="field"><span>{content.labels.fullName}</span><input name="fullName" required /></label>
        <label className="field"><span>{content.labels.email}</span><input type="email" name="email" required /></label>
        <label className="field"><span>{content.labels.phone}</span><input name="phone" required /></label>
        <label className="field"><span>{content.labels.date}</span><input type="date" name="date" required /></label>
        <label className="field"><span>{content.labels.time}</span><select name="time">{slots.map((slot) => <option key={slot} value={slot}>{slot}</option>)}</select></label>
        <label className="field"><span>{content.labels.duration}</span><select name="hours" value={hours} onChange={(e) => setHours(Number(e.target.value))}><option value="1">1h</option><option value="2">2h</option><option value="3">3h</option></select></label>
        <label className="field"><span>{content.labels.guests}</span><input type="number" min="1" name="passengers" value={passengers} onChange={(e) => setPassengers(Number(e.target.value))} required /></label>
        <label className="field"><span>{content.labels.pickup}</span><select name="pickupRequested" value={pickup} onChange={(e) => setPickup(e.target.value)}><option value="yes">{content.yes}</option><option value="no">{content.no}</option></select></label>
      </div>
      <label className="field"><span>{content.labels.pickupAddress}</span><input name="pickupAddress" defaultValue={pickup === 'no' ? defaultMeeting : ''} placeholder={defaultMeeting} /></label>
      <label className="field"><span>{content.labels.notes}</span><textarea rows={4} name="notes" placeholder="Hotel name, special requests, accessibility needs..." /></label>
      <aside className="booking-summary">
        <div>
          <p className="summary-label">Live total</p>
          <h3>€{total}</h3>
          <p>{passengers} passenger(s) × {hours} hour(s) × €50</p>
        </div>
        <ul>
          <li>Instant confirmation after successful payment</li>
          <li>Default meeting point: Via Tunisi 5A</li>
          <li>Private booking only</li>
        </ul>
        <input type="hidden" name="totalPrice" value={String(total)} />
        <input type="hidden" name="locale" value={locale} />
        <button className="primary-btn" type="submit">{content.submit}</button>
      </aside>
    </form>
  );
}

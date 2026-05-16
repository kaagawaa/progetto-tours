'use client';

import { useState } from 'react';
import { calc, dict, getTourTypes, languageChoices, slots } from '@/lib/site';

export function InteractiveReserve({ locale }: { locale: string }) {
  const d = dict(locale);
  const tours = getTourTypes(locale);
  const [guests, setGuests] = useState(2);
  const [hours, setHours] = useState(1);
  const [step, setStep] = useState(1);
  const [tourType, setTourType] = useState('essential');
  const total = calc(guests, hours);

  function chooseTour(type: string) {
    setTourType(type);
    setHours(type === 'essential' ? 1 : 2);
  }

  return (
    <div className="reserve-wrap">
      <div className="step-tabs">
        <button type="button" className={step===1?'step-on':''} onClick={() => setStep(1)}>{d.stepEssential}</button>
        <button type="button" className={step===2?'step-on':''} onClick={() => setStep(2)}>{d.stepExperience}</button>
      </div>
      <form className="reserve-card" action={`/${locale}/api/create-checkout`} method="post">
        {step === 1 ? (
          <div className="step-panel">
            <div className="tour-type-grid">
              {tours.map((tour) => (
                <button
                  key={tour.id}
                  type="button"
                  className={`tour-choice ${tourType === tour.id ? 'tour-choice-active' : ''}`}
                  onClick={() => chooseTour(tour.id)}
                >
                  <strong>{tour.name}</strong>
                  <span>{tour.hours}</span>
                  <small>{tour.description}</small>
                </button>
              ))}
            </div>
            <input type="hidden" name="tourType" value={tourType} />
            <div className="form-grid two">
              <label className="field"><span>{d.reservationPerson}</span><input name="fullName" placeholder={d.reservationPerson} required /></label>
              <label className="field"><span>{d.email}</span><input type="email" name="email" placeholder={d.email} required /></label>
            </div>
            <div className="form-grid four">
              <label className="field"><span>{d.date}</span><input type="date" name="date" required /></label>
              <label className="field"><span>{d.time}</span><select name="time">{slots.map((s) => <option key={s}>{s}</option>)}</select></label>
              <label className="field"><span>{d.guests}</span><input type="number" min="1" name="guests" value={guests} onChange={(e) => setGuests(Number(e.target.value))} /></label>
              <label className="field"><span>{d.language}</span><select name="preferredLanguage">{languageChoices.map((l) => <option key={l}>{l}</option>)}</select></label>
            </div>
            <div className="reserve-actions"><button type="button" className="primary-btn" onClick={() => setStep(2)}>{d.continue}</button></div>
          </div>
        ) : (
          <div className="step-panel">
            <div className="form-grid two">
              <label className="field"><span>{d.pickup}</span><input name="pickupAddress" placeholder={d.pickup} /></label>
              <label className="field"><span>{d.duration}</span><select name="hours" value={hours} onChange={(e) => setHours(Number(e.target.value))}>
                {tourType === 'essential' ? <option value="1">1</option> : <><option value="2">2</option><option value="3">3</option></>}
              </select></label>
            </div>
            <div className="reserve-summary">
              <div>
                <p>{d.totalEstimate}</p>
                <strong>€{total}</strong>
                <small>{(tours.find((tour) => tour.id === tourType)?.name) || ''} · {guests} · {hours}</small>
              </div>
              <div className="reserve-actions dual">
                <button type="button" className="secondary-btn" onClick={() => setStep(1)}>{d.back}</button>
                <button className="primary-btn" type="submit">{d.continuePayment}</button>
              </div>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}

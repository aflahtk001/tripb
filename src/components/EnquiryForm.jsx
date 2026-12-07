import { useEffect, useState } from 'react';
import { site, services } from '../data/site';
import Icon from './Icon';
import CustomSelect from './CustomSelect';

export default function EnquiryForm({
  prefix = 'c',
  experiences = services.map((s) => s.name),
  initialExperience = '',
  hint = 'Opens WhatsApp with your message pre-filled.',
  nameInputRef,
  onSubmitted,
}) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [experience, setExperience] = useState(initialExperience);
  const [note, setNote] = useState('');

  useEffect(() => {
    if (initialExperience) setExperience(initialExperience);
  }, [initialExperience]);

  const allOptions = [...experiences, 'General / Multiple Experiences'];

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;

    const lines = [
      'Hi Trip B Varkala!',
      `Name: ${name.trim()}`,
      `Contact Number: ${phone.trim()}`,
      `Experience: ${experience.trim()}`,
    ];
    if (note.trim()) lines.push(`Note: ${note.trim()}`);

    const url = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`;
    onSubmitted?.();
    const win = window.open(url, '_blank', 'noopener');
    if (!win) window.location.href = url;
  };

  return (
    <form className="contact__form" data-wa={site.whatsapp} onSubmit={handleSubmit}>
      <div className="contact__row">
        <div className="field">
          <label htmlFor={`${prefix}-name`}>
            Your name <span aria-hidden="true">*</span>
          </label>
          <input
            ref={nameInputRef}
            id={`${prefix}-name`}
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor={`${prefix}-phone`}>
            Contact number <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${prefix}-phone`}
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="+91 98765 43210"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>
      </div>
      <div className="field">
        <label id={`${prefix}-exp-label`} htmlFor={`${prefix}-exp-btn`}>
          Experience <span aria-hidden="true">*</span>
        </label>
        <CustomSelect
          idPrefix={prefix}
          options={allOptions}
          value={experience}
          onChange={setExperience}
        />
      </div>
      <div className="field">
        <label htmlFor={`${prefix}-note`}>Note</label>
        <textarea
          id={`${prefix}-note`}
          name="note"
          rows={3}
          placeholder="Dates, number of guests, or anything you'd like to ask..."
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
      </div>
      <div className="contact__foot">
        <button type="submit" className="pill pill--dark">
          <span className="pill__dot">
            <Icon name="wa" />
          </span>
          <span>Send on WhatsApp</span>
        </button>
        {hint ? <p className="muted contact__hint">{hint}</p> : null}
      </div>
    </form>
  );
}

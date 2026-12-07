import { useEffect, useRef } from 'react';
import { services } from '../data/site';
import { getLenis } from '../hooks/scrollManager';
import { Eyebrow } from './Primitives';
import EnquiryForm from './EnquiryForm';

export default function EnquiryModal({
  id = 'enquire-modal',
  open,
  experience = '',
  onClose,
  kicker = 'Quick enquiry',
  title = 'Enquire on WhatsApp',
  subtitle = 'Fill in your details and we will open WhatsApp ready to chat.',
  experiences = services.map((s) => s.name),
}) {
  const dialogRef = useRef(null);
  const nameRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      if (!dialog.open) {
        getLenis()?.stop();
        dialog.showModal();
        nameRef.current?.focus();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className="modal"
      id={id}
      aria-labelledby={`${id}-title`}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      onClose={() => {
        getLenis()?.start();
        onClose();
      }}
    >
      <div className="modal__card" data-lenis-prevent>
        <div className="modal__head">
          <div>
            <Eyebrow>{kicker}</Eyebrow>
            <h2 className="modal__title" id={`${id}-title`}>
              {title}
            </h2>
            {subtitle ? <p className="modal__sub">{subtitle}</p> : null}
          </div>
          <button type="button" className="modal__close" aria-label="Close" onClick={onClose}>
            ✕
          </button>
        </div>
        <EnquiryForm
          prefix="m"
          experiences={experiences}
          initialExperience={experience}
          hint=""
          nameInputRef={nameRef}
          onSubmitted={onClose}
        />
      </div>
    </dialog>
  );
}

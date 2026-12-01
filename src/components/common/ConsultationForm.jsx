const WHATSAPP_NUMBER = '918754213685';

const SERVICES = [
  'Naturopathy',
  'Yoga Therapy',
  'Diet & Nutrition',
  'Acupuncture',
  'Therapeutic Massage',
  'Cupping Therapy',
  'Chiropractic Care',
  'Physiotherapy',
  'Not sure yet',
];

export function ConsultationForm({ modal = false, onClose }) {
  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const values = Object.fromEntries(formData.entries());
    const message = [
      'Hello, I would like to request a consultation.',
      '',
      `Name: ${values.name}`,
      `Phone: ${values.phone}`,
      `Service: ${values.service}`,
      `Preferred date: ${values.date || 'Flexible'}`,
      `Message: ${values.message || 'Not provided'}`,
    ].join('\n');

    window.location.assign(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`);
  };

  const fieldClass = 'w-full min-w-0 rounded-lg border border-outline-variant/60 bg-surface px-3 py-2.5 font-body-sm text-body-sm text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20';
  const labelClass = 'mb-1.5 block font-label-sm text-label-sm text-on-surface-variant';

  return (
    <section aria-labelledby="consultation-form-heading" className={modal ? 'w-full' : 'px-margin md:px-margin-tablet lg:px-margin-desktop py-space-lg w-full'}>
      <div className="rounded-2xl bg-primary-fixed/50 p-space-md md:p-space-lg">
        <div className="mb-space-md flex items-start justify-between gap-4">
          <div>
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary font-semibold">New patients</span>
            <h2 className="font-headline-sm text-headline-sm text-on-surface mt-1" id="consultation-form-heading">Request a consultation</h2>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">Share a few details and continue to WhatsApp to send your request to our care team.</p>
          </div>
          {modal && onClose && (
            <button aria-label="Close consultation form" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface text-on-surface hover:bg-surface-container" onClick={onClose} type="button">
              <span aria-hidden="true" className="material-symbols-outlined">close</span>
            </button>
          )}
        </div>

        <form className="grid grid-cols-1 gap-space-sm sm:grid-cols-2 md:gap-space-md" onSubmit={handleSubmit}>
          <div className="min-w-0">
            <label className={labelClass} htmlFor="consultation-name">Your name</label>
            <input autoComplete="name" className={fieldClass} id="consultation-name" name="name" placeholder="Full name" required />
          </div>
          <div className="min-w-0">
            <label className={labelClass} htmlFor="consultation-phone">Phone number</label>
            <input autoComplete="tel" className={fieldClass} id="consultation-phone" name="phone" placeholder="Your contact number" required type="tel" />
          </div>
          <div className="min-w-0">
            <label className={labelClass} htmlFor="consultation-service">Service you’re interested in</label>
            <select className={fieldClass} defaultValue="" id="consultation-service" name="service" required>
              <option disabled value="">Select a service</option>
              {SERVICES.map((service) => <option key={service} value={service}>{service}</option>)}
            </select>
          </div>
          <div className="min-w-0">
            <label className={labelClass} htmlFor="consultation-date">Preferred date (optional)</label>
            <input className={fieldClass} id="consultation-date" name="date" type="date" />
          </div>
          <div className="min-w-0 sm:col-span-2">
            <label className={labelClass} htmlFor="consultation-message">How can we help? (optional)</label>
            <textarea className={`${fieldClass} min-h-24 resize-y`} id="consultation-message" name="message" placeholder="Tell us briefly about your concern or goals." rows="3" />
          </div>
          <div className="sm:col-span-2">
            <button className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#F3DC96] via-[#E5C062] to-[#B8963E] px-5 py-3 font-label-sm text-label-sm uppercase tracking-wider text-on-secondary-fixed sm:w-auto" type="submit">
              <span aria-hidden="true" className="material-symbols-outlined text-[18px]">chat</span>
              Continue to WhatsApp
            </button>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-2">WhatsApp will open with your details filled in. Tap Send there to submit your request.</p>
          </div>
        </form>
      </div>
    </section>
  );
}

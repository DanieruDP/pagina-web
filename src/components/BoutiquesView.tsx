import { Check, MapPin, X } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { BOUTIQUE_HERO_IMAGE, BoutiqueLocation, BOUTIQUES } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

type ConsultationType = 'Personal Styling' | 'Made-to-Measure Fitting' | 'Collection Preview';

export function BoutiquesView() {
  const [selectedBoutique, setSelectedBoutique] = useState<BoutiqueLocation | null>(null);
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [preferredDate, setPreferredDate] = useState('2026-11-28');
  const [consultationType, setConsultationType] = useState<ConsultationType>('Personal Styling');
  const [prepareGarments, setPrepareGarments] = useState(true);
  const [confirmationCode, setConfirmationCode] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const openModal = (boutique: BoutiqueLocation) => {
    setSelectedBoutique(boutique);
    setConfirmationCode(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedBoutique || !guestName.trim() || !guestEmail.trim() || saving) return;
    setSaving(true);
    setSaveError(null);
    try {
      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          boutiqueId: selectedBoutique.id,
          boutiqueCity: selectedBoutique.city,
          guestName,
          guestEmail,
          preferredDate,
          consultationType,
          prepareGarments,
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'No se pudo guardar la cita.');
      setConfirmationCode(result.confirmationCode);
    } catch (error) {
      setSaveError(error instanceof Error ? error.message : 'No se pudo guardar la cita localmente.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 pt-8 sm:pt-12 pb-24">
      {/* Header & Flagship Architectural Photo */}
      <section className="pb-14 border-b border-[#EAE6DF]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-8">
          <div className="lg:col-span-7">
            <p className="label-caps text-[#767676] mb-2">Global Salons</p>
            <h1 className="display-lg text-[#111111]">Flagship Boutiques</h1>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="text-[15px] leading-relaxed text-[#5E5E5E]">
              Designed in limestone, raw oak, and diffused daylight. Private appointments offer
              bespoke fittings and archival garment viewings.
            </p>
          </div>
        </div>

        <div className="w-full aspect-[16/9] max-h-[540px] overflow-hidden rounded-[0.5rem] bg-[#F4F3F1] border border-[#EAE6DF]">
          <ResilientImage
            src={BOUTIQUE_HERO_IMAGE}
            alt="L'Écrin Minimal Paris Rue Saint-Honoré flagship interior with travertine stone tables"
            className="w-full h-full object-cover object-center"
            aspectClassName="w-full h-full"
          />
        </div>
      </section>

      {/* Store Locator Cards Grid */}
      <section className="pt-14">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <p className="label-caps text-[#767676] mb-2">Directory</p>
            <h2 className="headline-md text-[#111111]">Atelier Locations</h2>
          </div>
          <span className="text-xs text-[#767676] tabular-nums">{BOUTIQUES.length} Salons</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BOUTIQUES.map((boutique) => (
            <article
              key={boutique.id}
              className="bg-white border border-[#EAE6DF] rounded-[0.5rem] p-5 flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="label-caps text-[#767676]">{boutique.district}</span>
                  <span className="px-2.5 py-1 rounded-[0.25rem] bg-[#F3F1EC] label-caps text-[#111111] tabular-nums">
                    {boutique.distance}
                  </span>
                </div>

                <h3 className="headline-sm text-[#111111] mb-2">{boutique.city}</h3>
                <p className="text-sm text-[#444748] leading-relaxed mb-3">{boutique.address}</p>

                <div className="space-y-1 text-xs text-[#767676]">
                  <p>{boutique.hours}</p>
                  <p className="tabular-nums">{boutique.phone}</p>
                </div>

                <p className="mt-4 pt-3 border-t border-[#EAE6DF] text-xs text-[#5E5E5E]">
                  {boutique.services.join(' · ')}
                </p>
              </div>

              <button
                type="button"
                onClick={() => openModal(boutique)}
                className="w-full h-[44px] rounded-full bg-[#F3F1EC] text-[#111111] text-xs font-medium tracking-[0.02em] inline-flex items-center justify-center gap-2 cursor-pointer hover:bg-[#111111] hover:text-white active:scale-[0.98] ecrin-transition focus-visible:outline-2 focus-visible:outline-[#111111]"
              >
                <MapPin size={13} strokeWidth={1.5} />
                Book Private Appointment
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* Private Appointment Modal */}
      {selectedBoutique && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="appointment-modal-title"
        >
          <div className="w-full max-w-lg rounded-[1.5rem] bg-white border border-[#EAE6DF] ecrin-ambient-shadow p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setSelectedBoutique(null)}
              aria-label="Close appointment dialog"
              className="absolute top-6 right-6 w-9 h-9 rounded-full bg-[#F3F1EC] flex items-center justify-center text-[#111111] cursor-pointer hover:bg-[#EAE6DF] ecrin-transition"
            >
              <X size={16} strokeWidth={1.5} />
            </button>

            {confirmationCode ? (
              <div className="py-6">
                <p className="label-caps text-[#767676] mb-2">Appointment Confirmed</p>
                <h2 id="appointment-modal-title" className="headline-lg text-[#111111] mb-3">
                  {selectedBoutique.city} Salon Reserved
                </h2>
                <p className="text-sm text-[#5E5E5E] leading-relaxed mb-6">
                  Your {consultationType.toLowerCase()} is confirmed for{' '}
                  <span className="text-[#111111] font-medium tabular-nums">{preferredDate}</span>{' '}
                  at {selectedBoutique.address}.
                </p>

                <div className="p-4 rounded-[0.5rem] bg-[#FAF9F7] border border-[#EAE6DF] space-y-2 mb-8">
                  <div className="flex justify-between text-xs">
                    <span className="text-[#767676]">Reference</span>
                    <span className="text-[#111111] font-medium tabular-nums">
                      {confirmationCode}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-[#767676]">Guest</span>
                    <span className="text-[#111111]">{guestName}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-[#767676]">Garment Pre-Pull</span>
                    <span className="text-[#111111]">
                      {prepareGarments ? 'Requested' : 'Standard Salon'}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedBoutique(null)}
                  className="w-full h-[52px] rounded-full bg-[#111111] text-white text-sm font-medium cursor-pointer hover:opacity-90 active:scale-[0.98] ecrin-transition"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <p className="label-caps text-[#767676] mb-1.5">Private Salon</p>
                  <h2 id="appointment-modal-title" className="headline-md text-[#111111]">
                    {selectedBoutique.city} — {selectedBoutique.district}
                  </h2>
                  <p className="text-xs text-[#767676] mt-1">{selectedBoutique.address}</p>
                </div>

                {/* Understated bottom-border form inputs */}
                <div className="space-y-5">
                  <div>
                    <label
                      htmlFor="guest-name"
                      className="block label-caps text-[#767676] mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="guest-name"
                      type="text"
                      required
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="Camille Laurent"
                      className="w-full py-2.5 bg-transparent border-b border-[#EAE6DF] text-sm text-[#111111] placeholder:text-[#767676]/70 focus:outline-none focus:border-[#111111]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="guest-email"
                        className="block label-caps text-[#767676] mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="guest-email"
                        type="email"
                        required
                        value={guestEmail}
                        onChange={(e) => setGuestEmail(e.target.value)}
                        placeholder="camille@atelier.fr"
                        className="w-full py-2.5 bg-transparent border-b border-[#EAE6DF] text-sm text-[#111111] placeholder:text-[#767676]/70 focus:outline-none focus:border-[#111111]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="preferred-date"
                        className="block label-caps text-[#767676] mb-1.5"
                      >
                        Preferred Date
                      </label>
                      <input
                        id="preferred-date"
                        type="date"
                        required
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full py-2.5 bg-transparent border-b border-[#EAE6DF] text-sm text-[#111111] tabular-nums focus:outline-none focus:border-[#111111]"
                      />
                    </div>
                  </div>
                </div>

                {/* Minimalist Circular Radio Buttons */}
                <div>
                  <span className="block label-caps text-[#767676] mb-3">Consultation Format</span>
                  <div className="space-y-2.5">
                    {(
                      [
                        'Personal Styling',
                        'Made-to-Measure Fitting',
                        'Collection Preview',
                      ] as ConsultationType[]
                    ).map((option) => {
                      const active = consultationType === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setConsultationType(option)}
                          className="w-full flex items-center gap-3 py-1.5 text-left cursor-pointer"
                        >
                          <span
                            className={`w-[18px] h-[18px] rounded-full border-[1.25px] flex items-center justify-center shrink-0 ecrin-transition ${
                              active
                                ? 'border-[#111111] bg-[#111111]'
                                : 'border-[#747878] bg-white'
                            }`}
                          >
                            {active && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                          </span>
                          <span className="text-sm text-[#111111]">{option}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Minimalist Circular Checkbox */}
                <button
                  type="button"
                  onClick={() => setPrepareGarments((prev) => !prev)}
                  className="w-full flex items-center gap-3 py-2 border-t border-[#EAE6DF] pt-4 text-left cursor-pointer"
                >
                  <span
                    className={`w-[18px] h-[18px] rounded-full border-[1.25px] flex items-center justify-center shrink-0 ecrin-transition ${
                      prepareGarments
                        ? 'border-[#111111] bg-[#111111] text-white'
                        : 'border-[#747878] bg-white'
                    }`}
                  >
                    {prepareGarments && <Check size={11} strokeWidth={1.75} />}
                  </span>
                  <span className="text-xs text-[#444748]">
                    Prepare Autumn / Winter cashmere coats in my salon suite prior to arrival
                  </span>
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="w-full h-[52px] rounded-full bg-[#111111] text-white text-sm font-medium tracking-[0.02em] cursor-pointer hover:opacity-90 active:scale-[0.98] ecrin-transition"
                >
                  {saving ? 'Saving Appointment…' : 'Confirm Private Appointment'}
                </button>
                {saveError && <p role="alert" className="text-sm text-red-700">{saveError}</p>}
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

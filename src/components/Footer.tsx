import { Mail, MapPin, ExternalLink } from 'lucide-react';
import { PageId, SCHOOL_INFO } from '../data/schoolData';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

const FOOTER_LINKS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About & Legacy' },
  { id: 'academics', label: 'Academics & Enrollment' },
  { id: 'facilities', label: 'Facilities & Labs' },
  { id: 'events', label: 'Events & Awareness' },
  { id: 'alumni', label: 'Alumni' },
  { id: 'contact', label: 'Location & Contact' },
];

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-[#C8923E]/30 bg-[#0F1F3D] text-[#E2E8F0]">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Institutional Identity */}
          <div className="md:col-span-5">
            <h2 className="font-serif text-xl font-semibold text-white sm:text-2xl">
              {SCHOOL_INFO.name}
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#CBD5E1]">
              Government secondary and higher secondary institution under the{' '}
              {SCHOOL_INFO.department}. Serving learners in Classes 9 to 12 since{' '}
              {SCHOOL_INFO.established} with bilingual Hindi and English education under the{' '}
              {SCHOOL_INFO.board}.
            </p>
            <p className="mt-4 font-mono text-xs text-[#EBD4AA] tabular-nums">
              UDISE+ Code: {SCHOOL_INFO.udiseCode}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-wider text-[#EBD4AA] uppercase">
              Pages
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="cursor-pointer text-sm text-[#CBD5E1] transition-colors hover:text-white"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-wider text-[#EBD4AA] uppercase">
              Campus &amp; Contact
            </h3>
            <div className="mt-4 space-y-3 text-sm text-[#CBD5E1]">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C8923E]" aria-hidden="true" />
                <span>
                  {SCHOOL_INFO.addressLine}
                  <br />
                  {SCHOOL_INFO.state}, India
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#C8923E]" aria-hidden="true" />
                <a
                  href={`mailto:${SCHOOL_INFO.email}`}
                  className="transition-colors hover:text-white"
                >
                  {SCHOOL_INFO.email}
                </a>
              </p>
              <div className="pt-2">
                <a
                  href={SCHOOL_INFO.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#EBD4AA] underline underline-offset-4 transition-colors hover:text-white"
                >
                  <span>Open Directions in Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Citation Rule */}
        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-6 text-xs text-[#94A3B8] sm:flex-row sm:items-center sm:justify-between">
          <p>
            Official Record: {SCHOOL_INFO.officialRecordName} · Source: {SCHOOL_INFO.udiseUpdatedLabel}
          </p>
          <p>
            Principal / HM: {SCHOOL_INFO.principalName}
          </p>
        </div>
      </div>
    </footer>
  );
}

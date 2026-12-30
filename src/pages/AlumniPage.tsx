import { useState } from 'react';
import { Mail, User } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import {
  ALUMNI_SLOTS,
  AlumniTrack,
  SCHOOL_INFO,
} from '../data/schoolData';

const TRACK_FILTERS: { id: AlumniTrack; label: string }[] = [
  { id: 'all', label: 'All Pathways' },
  { id: 'higher-studies', label: 'Higher Education' },
  { id: 'teaching', label: 'Teaching' },
  { id: 'healthcare', label: 'Healthcare' },
  { id: 'public-service', label: 'Public Services' },
  { id: 'stem', label: 'Engineering & Tech' },
  { id: 'enterprise', label: 'Commerce' },
];

export function AlumniPage() {
  const [selectedTrack, setSelectedTrack] = useState<AlumniTrack>('all');

  const visibleSlots =
    selectedTrack === 'all'
      ? ALUMNI_SLOTS
      : ALUMNI_SLOTS.filter((slot) => slot.track === selectedTrack);

  return (
    <div className="page-enter">
      <PageHeader
        sectionLabel="05 · Alumni Archive"
        title="Honoring Former Students Since 1982"
        subtitle="A structured showcase ready to record verified alumni names, batches, portraits, and career journeys across higher studies, education, healthcare, public service, and industry."
        metaLine="Archive Framework Ready · Verified Entries Maintained by School Administration"
      />

      {/* Introduction & Filter Bar */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-widest text-[#9C6820] uppercase">
              Structured Alumni Showcase
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0F1F3D]">
              Graduate Profile Directory
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              To ensure institutional accuracy, individual names and photographs are intentionally reserved below until verified records and consent are provided by former students and batches.
            </p>
          </div>
        </div>

        {/* Pathway Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter alumni profiles by pathway"
          className="mt-8 flex flex-wrap gap-1.5 border-b border-[#E2E8F0] pb-4"
        >
          {TRACK_FILTERS.map((tab) => {
            const active = selectedTrack === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setSelectedTrack(tab.id)}
                className={`cursor-pointer rounded-sm border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'border-[#0F1F3D] bg-[#0F1F3D] text-white'
                    : 'border-[#CBD5E1] bg-white text-[#475569] hover:border-[#0F1F3D]/40 hover:text-[#0F1F3D]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Structured Alumni Cards */}
        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {visibleSlots.map((slot) => (
            <article
              key={slot.id}
              className="flex flex-col border border-[#E2E8F0] bg-white"
            >
              {/* Clean Portrait Slot */}
              <div className="flex flex-col items-center justify-center border-b border-[#E2E8F0] bg-[#F4F6FA] px-6 py-10 text-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#0F1F3D]/15 bg-white text-[#0F1F3D]/60">
                  <User className="h-8 w-8" strokeWidth={1.5} aria-hidden="true" />
                </div>
                <p className="mt-4 font-mono text-xs text-[#64748B]">
                  {slot.slotLabel} · Portrait Reserved
                </p>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-2 text-xs text-[#64748B]">
                  <span className="font-semibold text-[#9C6820]">{slot.trackLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{slot.batchPlaceholder}</span>
                </div>

                <h3 className="mt-2.5 font-serif text-xl font-semibold text-[#0F1F3D]">
                  {slot.namePlaceholder}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#334155]">
                  {slot.currentRole}
                </p>
                <p className="mt-0.5 text-xs text-[#64748B]">
                  {slot.institution}
                </p>

                <p className="mt-4 flex-1 border-t border-[#E2E8F0] pt-4 text-xs leading-relaxed text-[#475569]">
                  {slot.profileNote}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Submit Profile Outreach */}
      <section className="border-t border-[#0F1F3D]/10 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-6 border border-[#CBD5E1] bg-[#F8F9FC] p-8 md:flex-row md:items-center">
            <div className="max-w-xl">
              <h2 className="font-serif text-2xl font-semibold text-[#0F1F3D]">
                Are You a Former Student of Project Kanya HS Pirtand?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                Share your full name, passing batch, higher-education or career journey, and an optional portrait photograph with the school office to be featured in our verified Alumni Archive.
              </p>
            </div>

            <a
              href={`mailto:${SCHOOL_INFO.email}?subject=Alumni%20Profile%20Submission%20-%20Project%20Kanya%20HS%20Pirtand`}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-sm bg-[#0F1F3D] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#182F59] whitespace-nowrap"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Email Alumni Details</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

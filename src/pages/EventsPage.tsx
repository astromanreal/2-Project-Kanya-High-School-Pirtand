import { useState } from 'react';
import { PageHeader } from '../components/PageHeader';
import { MediaFrame } from '../components/MediaFrame';
import {
  EventCategory,
  SCHOOL_IMAGES,
  SCHOOL_PROGRAMS,
} from '../data/schoolData';

const FILTER_TABS: { id: EventCategory; label: string }[] = [
  { id: 'all', label: 'All Programs' },
  { id: 'academics', label: 'Academics & Careers' },
  { id: 'science', label: 'Science & Culture' },
  { id: 'wellbeing', label: 'Health & Empowerment' },
];

export function EventsPage() {
  const [selectedCategory, setSelectedCategory] = useState<EventCategory>('all');

  const visiblePrograms =
    selectedCategory === 'all'
      ? SCHOOL_PROGRAMS
      : SCHOOL_PROGRAMS.filter((p) => p.category === selectedCategory);

  return (
    <div className="page-enter">
      <PageHeader
        sectionLabel="04 · Events & Awareness"
        title="Academic Workshops, Science Exhibitions & Empowerment Drives"
        subtitle="Annual programs enriching secondary and +2 education beyond textbooks—from board preparation and career guidance to hygiene awareness and girls' leadership."
        metaLine="Session Calendar 2025–26 · Classes 9–12 · Co-Curricular & Community Programs"
      />

      {/* Featured Editorial Pair */}
      <section className="border-b border-[#0F1F3D]/10 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <figure>
              <MediaFrame
                src={SCHOOL_IMAGES.boardExamWorkshop}
                alt="Students participating in a board exam preparation workshop"
                aspectClass="aspect-[4/3]"
                fallbackTitle="Board Exam Preparation Workshop"
              />
              <figcaption className="mt-3 text-xs leading-relaxed text-[#475569]">
                <strong className="font-semibold text-[#0F1F3D]">Academic Readiness</strong> — Pre-board clinics and career orientation supporting JAC Class 10 and Class 12 candidates.
              </figcaption>
            </figure>
            <figure>
              <MediaFrame
                src={SCHOOL_IMAGES.scienceExhibition}
                alt="Students demonstrating solar and water conservation models at a science exhibition"
                aspectClass="aspect-[4/3]"
                fallbackTitle="Annual Science Exhibition"
              />
              <figcaption className="mt-3 text-xs leading-relaxed text-[#475569]">
                <strong className="font-semibold text-[#0F1F3D]">Inquiry in Action</strong> — Working models on renewable energy, water harvesting, and rural sustainability.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Filterable Program Directory */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium tracking-widest text-[#9C6820] uppercase">
              Annual Program Tracks
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0F1F3D]">
              Campus Initiatives
            </h2>
          </div>

          {/* Interactive segmented filter bar */}
          <div
            role="tablist"
            aria-label="Filter programs by category"
            className="flex flex-wrap gap-1 rounded-sm border border-[#CBD5E1] bg-white p-1"
          >
            {FILTER_TABS.map((tab) => {
              const active = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`cursor-pointer rounded-sm px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#0F1F3D] text-white'
                      : 'text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F1F3D]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {visiblePrograms.map((program) => (
            <article
              key={program.id}
              className="flex flex-col border border-[#E2E8F0] bg-white p-7"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
                <span className="font-semibold text-[#9C6820]">
                  {program.categoryLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span>{program.audience}</span>
                <span aria-hidden="true">·</span>
                <span>{program.cadence}</span>
              </div>

              <h3 className="mt-3 font-serif text-2xl font-semibold text-[#0F1F3D]">
                {program.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                {program.summary}
              </p>

              <ul className="mt-5 space-y-2 border-t border-[#E2E8F0] pt-4 text-sm text-[#334155]">
                {program.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#B47B2B]"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <p className="mt-10 border-t border-[#E2E8F0] pt-6 text-xs text-[#64748B]">
          Event notices, photographs, and exact session dates can be added directly to each program record ahead of scheduled campus activities.
        </p>
      </section>
    </div>
  );
}

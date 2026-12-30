import { ArrowRight, User } from 'lucide-react';
import {
  ENROLLMENT_TOTALS,
  PageId,
  SCHOOL_IMAGES,
  SCHOOL_INFO,
} from '../data/schoolData';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
}

const HIGHLIGHTS: {
  figure: string;
  label: string;
  detail: string;
  page: PageId;
}[] = [
  {
    figure: 'Est. 1982',
    label: 'Legacy of Public Service',
    detail: 'Four decades of secondary and upgraded +2 education in Pirtand Block.',
    page: 'about',
  },
  {
    figure: 'Classes 9–12',
    label: 'Bilingual JAC Curriculum',
    detail: 'Co-educational instruction in Hindi and English under Jharkhand Academic Council.',
    page: 'academics',
  },
  {
    figure: `${ENROLLMENT_TOTALS.total} Students`,
    label: 'Session 2025–26 Enrollment',
    detail: `${ENROLLMENT_TOTALS.girls} girls and ${ENROLLMENT_TOTALS.boys} boys across secondary and +2 streams.`,
    page: 'academics',
  },
  {
    figure: '4 / 4 Tools',
    label: 'Labs & Digital Readiness',
    detail: 'Library, ICT Lab, Science Lab, and campus Internet available for learners.',
    page: 'facilities',
  },
];

const DIRECTORY_PAGES: {
  index: string;
  title: string;
  description: string;
  page: PageId;
}[] = [
  {
    index: '01',
    title: 'About & Legacy',
    description: 'Institutional history, UDISE+ record, administrative details, and vision.',
    page: 'about',
  },
  {
    index: '02',
    title: 'Academics & Enrollment',
    description: 'Session 2025–26 class-wise figures, social categories, faculty, and RTE norms.',
    page: 'academics',
  },
  {
    index: '03',
    title: 'Facilities & Labs',
    description: 'Learning tools, Grade A core amenities, and classroom condition record.',
    page: 'facilities',
  },
  {
    index: '04',
    title: 'Events & Awareness',
    description: 'Board prep clinics, career guidance, science exhibitions, and empowerment drives.',
    page: 'events',
  },
  {
    index: '05',
    title: 'Alumni Archive',
    description: 'Structured showcase ready to honor graduates across careers and higher studies.',
    page: 'alumni',
  },
  {
    index: '06',
    title: 'Location & Contact',
    description: 'Campus address, official email, interactive map, and direct directions.',
    page: 'contact',
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="page-enter">
      {/* Uncluttered Editorial Hero */}
      <section className="relative overflow-hidden bg-[#0F1F3D] text-white">
        <img
          src={SCHOOL_IMAGES.campusHero}
          alt="Campus courtyard and building of Upgraded +2 Project Kanya High School Pirtand"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0A1529]/95 via-[#0F1F3D]/85 to-[#0F1F3D]/45"
        />

        <div className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28 lg:py-32">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-widest text-[#EBD4AA]">
              Established 1982 · Giridih District, Jharkhand · UDISE 20061000102
            </p>
            <h1 className="mt-4 font-serif text-3xl font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
              {SCHOOL_INFO.name}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#E2E8F0] sm:text-lg">
              A government secondary and higher secondary institution under the Department of Education, offering bilingual Hindi and English education for Classes 9 to 12 under the JAC State Board.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => onNavigate('academics')}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-sm bg-[#B47B2B] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#9C6820] whitespace-nowrap"
              >
                <span>Explore Academics</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex min-h-[44px] cursor-pointer items-center border-b border-white/50 pb-0.5 text-sm font-medium text-white transition-colors hover:border-[#EBD4AA] hover:text-[#EBD4AA] whitespace-nowrap"
              >
                Read About Our Legacy
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width 4-Column Summary Highlights */}
      <section className="border-b border-[#0F1F3D]/10 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-14">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HIGHLIGHTS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => onNavigate(item.page)}
                className="group flex cursor-pointer flex-col justify-between border border-[#E2E8F0] bg-[#F8F9FC] p-6 text-left transition-colors hover:border-[#B47B2B]/60 hover:bg-white"
              >
                <div>
                  <p className="font-serif text-2xl font-semibold text-[#0F1F3D] tabular-nums">
                    {item.figure}
                  </p>
                  <p className="mt-2 text-sm font-semibold text-[#172033]">
                    {item.label}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    {item.detail}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#9C6820] transition-transform duration-200 group-hover:translate-x-1">
                  View section
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Prominent Principal's Welcome Section */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Well-Framed Portrait Placeholder for Ashish Kumar Mandilwar */}
          <div className="flex flex-col lg:col-span-5">
            <div className="flex flex-1 flex-col items-center justify-center border border-[#CBD5E1] bg-white p-8 shadow-sm">
              <div className="relative flex aspect-[3/4] w-full max-w-[300px] flex-col items-center justify-center border border-[#0F1F3D]/15 bg-gradient-to-b from-[#F4F6FA] to-[#E9EEF5] p-6 text-center">
                {SCHOOL_INFO.principalPhotoUrl ? (
                  <img
                    src={SCHOOL_INFO.principalPhotoUrl}
                    alt={`${SCHOOL_INFO.principalName}, ${SCHOOL_INFO.principalTitle}`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <>
                    <div className="flex h-24 w-24 items-center justify-center rounded-full border border-[#B47B2B]/40 bg-white text-[#0F1F3D]">
                      <User className="h-10 w-10 text-[#0F1F3D]/70" strokeWidth={1.5} aria-hidden="true" />
                    </div>
                    <p className="mt-6 font-serif text-lg font-semibold tracking-wide text-[#0F1F3D]">
                      AKM
                    </p>
                    <div className="my-3 h-px w-10 bg-[#B47B2B]" aria-hidden="true" />
                    <p className="text-xs leading-relaxed text-[#475569]">
                      Official portrait frame reserved for the Principal&apos;s photograph
                    </p>
                  </>
                )}
              </div>

              <div className="mt-6 text-center">
                <p className="font-serif text-xl font-semibold text-[#0F1F3D]">
                  {SCHOOL_INFO.principalName}
                </p>
                <p className="mt-1 text-xs font-medium tracking-wider text-[#9C6820] uppercase">
                  {SCHOOL_INFO.principalTitle}
                </p>
                <p className="mt-1 text-xs text-[#64748B]">
                  {SCHOOL_INFO.shortName} · Pirtand, Giridih
                </p>
              </div>
            </div>
          </div>

          {/* Welcome Message */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-xs font-medium tracking-widest text-[#9C6820] uppercase">
              From the Principal&apos;s Desk
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#0F1F3D] sm:text-4xl">
              Welcome to a Tradition of Learning, Discipline, and Rural Opportunity
            </h2>
            <div className="my-6 h-px w-16 bg-[#B47B2B]" aria-hidden="true" />

            <div className="max-w-2xl space-y-4 text-[15px] leading-[1.75] text-[#334155] sm:text-base">
              <p>
                Since our founding in 1982, Upgraded +2 Project Kanya High School Pirtand has stood as a trusted pillar of public education in Giridih District. Today, as a co-educational senior secondary school welcoming 757 learners across Classes 9 to 12, we remain committed to academic integrity, inclusive access, and bilingual mastery in both Hindi and English.
              </p>
              <p>
                With dedicated regular faculty, active Science and ICT laboratories, a growing school library, and strong community participation—especially in sustaining high girls&apos; enrollment—our campus prepares students not only for Jharkhand Academic Council examinations, but for higher education and responsible citizenship.
              </p>
              <p>
                I invite students, parents, alumni, and education officials to explore our transparent institutional record, facilities, and ongoing campus initiatives across these pages.
              </p>
            </div>

            <div className="mt-8 border-t border-[#E2E8F0] pt-6">
              <p className="font-serif text-lg font-semibold text-[#0F1F3D]">
                {SCHOOL_INFO.principalName}
              </p>
              <p className="text-sm text-[#475569]">
                {SCHOOL_INFO.principalTitle} · {SCHOOL_INFO.name}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Inner Page Directory */}
      <section className="border-t border-[#0F1F3D]/10 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium tracking-widest text-[#9C6820] uppercase">
                Institutional Directory
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0F1F3D]">
                Explore the School Record
              </h2>
            </div>
            <p className="max-w-sm text-sm text-[#475569]">
              Detailed statistics, laboratory inventories, and maps are organized cleanly into dedicated sections.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 divide-y divide-[#E2E8F0] border-y border-[#E2E8F0] md:grid-cols-2 md:divide-y-0">
            {DIRECTORY_PAGES.map((item, idx) => (
              <button
                key={item.page}
                type="button"
                onClick={() => onNavigate(item.page)}
                className={`group flex cursor-pointer items-start justify-between gap-6 py-7 text-left transition-colors hover:bg-[#F8F9FC] ${
                  idx % 2 === 0 ? 'md:pr-10' : 'md:border-l md:border-[#E2E8F0] md:pl-10'
                } ${idx >= 2 ? 'md:border-t md:border-[#E2E8F0]' : ''} px-3`}
              >
                <div className="flex gap-5">
                  <span className="font-mono text-sm font-medium text-[#9C6820] tabular-nums">
                    {item.index}.
                  </span>
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-[#0F1F3D] transition-colors group-hover:text-[#9C6820]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 max-w-md text-sm leading-relaxed text-[#475569]">
                      {item.description}
                    </p>
                  </div>
                </div>
                <ArrowRight
                  className="mt-1 h-4 w-4 shrink-0 text-[#94A3B8] transition-all duration-200 group-hover:translate-x-1 group-hover:text-[#B47B2B]"
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

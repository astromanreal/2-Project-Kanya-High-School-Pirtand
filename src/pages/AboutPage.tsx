import { ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { MediaFrame } from '../components/MediaFrame';
import {
  ADMIN_DETAILS,
  PageId,
  SCHOOL_IMAGES,
  SCHOOL_INFO,
} from '../data/schoolData';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

const VISION_PILLARS = [
  {
    index: '01',
    title: 'Strong Bilingual Foundations',
    body: 'Equipping rural students to read, reason, and write confidently across both Hindi and English mediums as they progress through JAC State Board coursework.',
  },
  {
    index: '02',
    title: 'Equity & Girls’ Continuation',
    body: 'Carrying forward our historic Project Kanya heritage by sustaining high female enrollment, safe campus infrastructure, and uninterrupted transition from Class 10 to +2.',
  },
  {
    index: '03',
    title: 'Practical & Digital Readiness',
    body: 'Pairing classroom instruction with hands-on Science Lab experiments, ICT computer exposure, library research, and internet-enabled academic resources.',
  },
  {
    index: '04',
    title: 'Transparent Public Stewardship',
    body: 'Maintaining accurate UDISE+ institutional records—celebrating strengths while honestly presenting faculty, classroom, and amenity needs for future growth.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="page-enter">
      <PageHeader
        sectionLabel="01 · About & Legacy"
        title="Four Decades of Public Secondary Education in Pirtand"
        subtitle="Founded in 1982 and upgraded to +2 higher secondary status, serving learners from Chirki Panchayat and surrounding rural communities of Giridih District."
        metaLine={`Official Record: ${SCHOOL_INFO.officialRecordName} · UDISE+ ${SCHOOL_INFO.udiseCode} · Session ${SCHOOL_INFO.sessionYear}`}
      />

      {/* Institutional History */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-widest text-[#9C6820] uppercase">
              Institutional History
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0F1F3D]">
              Rooted in Community Access Since 1982
            </h2>
            <div className="my-5 h-px w-14 bg-[#B47B2B]" aria-hidden="true" />
            <div className="max-w-2xl space-y-4 text-[15px] leading-[1.8] text-[#334155]">
              <p>
                Established in 1982 under the Department of Education, Government of Jharkhand,{' '}
                <strong className="font-semibold text-[#0F1F3D]">
                  Upgraded +2 Project Kanya High School Pirtand
                </strong>{' '}
                was conceived to widen secondary education access for rural families in Pirtand Block—with special historic emphasis on empowering girls to complete high school within their own block.
              </p>
              <p>
                Over the decades, the school evolved into a co-educational, non-residential senior secondary (+2) campus serving Classes 9 through 12 under the Jharkhand Academic Council (JAC) State Board. Instruction spans both Hindi and English mediums, ensuring students build strong academic fluency without leaving their home community.
              </p>
              <p>
                Situated in Village and Panchayat Chirki within the GOVT MS CHIRKI school cluster and the Giridih Assembly and Parliamentary constituency, the institution continues to serve a predominantly tribal (ST) and OBC student body with dignity, transparency, and steady public accountability.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure>
              <MediaFrame
                src={SCHOOL_IMAGES.campusHero}
                alt="Main courtyard and academic block of Upgraded +2 Project Kanya HS Pirtand"
                aspectClass="aspect-[4/3]"
                fallbackTitle="Pirtand Campus, Est. 1982"
              />
              <figcaption className="mt-2.5 text-xs text-[#64748B]">
                Campus overview representing our rural Pirtand Block higher secondary institution (Classes 9–12, operational since 1982).
              </figcaption>
            </figure>

            <div className="mt-8 border-t border-[#E2E8F0] pt-6">
              <blockquote className="font-serif text-lg italic leading-relaxed text-[#0F1F3D]">
                “Public education achieves its highest purpose when every young learner in a rural block can pursue Classes 9 through 12 with dignity, rigor, and clear pathways to higher study.”
              </blockquote>
              <p className="mt-3 text-xs font-medium text-[#64748B]">
                {SCHOOL_INFO.principalName} · {SCHOOL_INFO.principalTitle}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Administrative Record Table / Definition List */}
      <section className="border-y border-[#0F1F3D]/10 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-widest text-[#9C6820] uppercase">
              Official Administrative Profile
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0F1F3D]">
              Verified School Identification &amp; Governance Details
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#475569]">
              Recorded as per {SCHOOL_INFO.udiseUpdatedLabel}. All fields below reflect the institution&apos;s current operational status.
            </p>
          </div>

          <dl className="mt-10 grid grid-cols-1 border-t border-[#CBD5E1] md:grid-cols-2">
            {ADMIN_DETAILS.map((item) => (
              <div
                key={item.label}
                className="flex flex-col gap-1 border-b border-[#E2E8F0] py-4 pr-6 sm:flex-row sm:items-baseline sm:justify-between md:odd:pr-10 md:even:border-l md:even:border-[#E2E8F0] md:even:pl-10"
              >
                <dt className="text-xs font-medium tracking-wide text-[#64748B]">
                  {item.label}
                </dt>
                <dd
                  className={`text-sm font-semibold text-[#0F1F3D] sm:text-right ${
                    item.mono ? 'font-mono tabular-nums' : ''
                  }`}
                >
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Vision for Secondary & +2 Learners */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-widest text-[#9C6820] uppercase">
            Educational Vision
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0F1F3D]">
            Commitments for Secondary &amp; +2 Learners
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {VISION_PILLARS.map((pillar) => (
            <div
              key={pillar.index}
              className="border border-[#E2E8F0] bg-white p-7"
            >
              <p className="font-mono text-xs font-medium text-[#9C6820] tabular-nums">
                {pillar.index}.
              </p>
              <h3 className="mt-2 font-serif text-xl font-semibold text-[#0F1F3D]">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                {pillar.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-6 border-t border-[#E2E8F0] pt-8">
          <button
            type="button"
            onClick={() => onNavigate('academics')}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-sm bg-[#0F1F3D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#182F59]"
          >
            <span>View Enrollment &amp; Faculty Data</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('facilities')}
            className="cursor-pointer border-b border-[#0F1F3D]/40 pb-0.5 text-sm font-medium text-[#0F1F3D] transition-colors hover:border-[#B47B2B] hover:text-[#9C6820]"
          >
            Explore Facilities &amp; Labs
          </button>
        </div>
      </section>
    </div>
  );
}

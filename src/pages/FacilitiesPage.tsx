import { CheckCircle2, MinusCircle } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { MediaFrame } from '../components/MediaFrame';
import {
  CORE_AMENITIES,
  FACULTY_SUMMARY,
  LEARNING_TOOLS,
  SCHOOL_IMAGES,
  SCHOOL_INFO,
} from '../data/schoolData';

export function FacilitiesPage() {
  const availableCount = CORE_AMENITIES.filter((a) => a.available).length;
  const unavailableItems = CORE_AMENITIES.filter((a) => !a.available);

  return (
    <div className="page-enter">
      <PageHeader
        sectionLabel="03 · Facilities & Labs"
        title="Learning Tools, Campus Infrastructure & Core Amenities"
        subtitle="Full 4/4 academic learning tool score alongside Grade A (7/8, 88%) core amenities, presented with transparent disclosure of facilities still needed."
        metaLine={`Learning Tools: 4/4 (100%) · Core Amenities: Grade A · 7/8 (88%) · Classrooms: ${FACULTY_SUMMARY.classroomsGood}/${FACULTY_SUMMARY.classroomsTotal} Good Condition`}
      />

      {/* Score Summary Strip */}
      <section className="border-b border-[#0F1F3D]/10 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="border border-[#E2E8F0] bg-[#F8F9FC] p-6">
              <p className="text-xs font-medium text-[#64748B]">Learning Tools Score</p>
              <p className="mt-2 font-mono text-3xl font-semibold text-[#0F1F3D] tabular-nums">
                4 / 4 · 100%
              </p>
              <p className="mt-1.5 text-sm text-[#475569]">
                Library, ICT Lab, Science Lab, and Internet connectivity all available.
              </p>
            </div>
            <div className="border border-[#E2E8F0] bg-[#F8F9FC] p-6">
              <p className="text-xs font-medium text-[#64748B]">Core Amenities Rating</p>
              <p className="mt-2 font-mono text-3xl font-semibold text-[#0F1F3D] tabular-nums">
                Grade A · 88%
              </p>
              <p className="mt-1.5 text-sm text-[#475569]">
                7 of 8 benchmark amenities recorded available; Playground &amp; CWSN Toilet pending.
              </p>
            </div>
            <div className="border border-[#E2E8F0] bg-[#F8F9FC] p-6">
              <p className="text-xs font-medium text-[#64748B]">Instructional Classrooms</p>
              <p className="mt-2 font-mono text-3xl font-semibold text-[#0F1F3D] tabular-nums">
                6 / 6 Good
              </p>
              <p className="mt-1.5 text-sm text-[#475569]">
                Every classroom on campus is reported in good structural condition.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Photography Split */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <figure>
            <MediaFrame
              src={SCHOOL_IMAGES.scienceIctLab}
              alt="Science and ICT computer laboratory inside the school"
              aspectClass="aspect-[4/3]"
              fallbackTitle="Science & ICT Laboratory"
            />
            <figcaption className="mt-3 text-sm text-[#475569]">
              <strong className="font-semibold text-[#0F1F3D]">Science &amp; ICT Labs</strong> — Practical laboratory instruments and desktop computers supporting JAC board coursework and digital literacy.
            </figcaption>
          </figure>
          <figure>
            <MediaFrame
              src={SCHOOL_IMAGES.libraryHall}
              alt="School library reading hall with bookshelves and study tables"
              aspectClass="aspect-[4/3]"
              fallbackTitle="School Library Hall"
            />
            <figcaption className="mt-3 text-sm text-[#475569]">
              <strong className="font-semibold text-[#0F1F3D]">Campus Library</strong> — Quiet study hall housing bilingual Hindi and English textbooks, reference volumes, and exam guides.
            </figcaption>
          </figure>
        </div>

        {/* 4/4 Learning Tools Grid */}
        <div className="mt-16">
          <p className="text-xs font-medium tracking-widest text-[#9C6820] uppercase">
            Academic &amp; Digital Readiness · 4/4 (100%)
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0F1F3D]">
            Core Learning Tools
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {LEARNING_TOOLS.map((tool, index) => (
              <div
                key={tool.name}
                className="border border-[#E2E8F0] bg-white p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs text-[#64748B] tabular-nums">
                      0{index + 1}. {tool.category}
                    </p>
                    <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#0F1F3D]">
                      {tool.name}
                    </h3>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#14532D]">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span>{tool.status}</span>
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                  {tool.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Amenities Inventory Table */}
      <section className="border-t border-[#0F1F3D]/10 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-widest text-[#9C6820] uppercase">
                Infrastructure Audit · Grade A (7/8, 88%)
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0F1F3D]">
                Core Amenities &amp; Transparent Availability Record
              </h2>
              <p className="mt-2 text-sm text-[#475569]">
                Recorded under {SCHOOL_INFO.udiseUpdatedLabel}. Both available assets ({availableCount} listed entries) and pending items ({unavailableItems.length}) are documented plainly.
              </p>
            </div>
          </div>

          <div className="mt-10 overflow-x-auto border-t border-[#CBD5E1]">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead>
                <tr className="border-b border-[#CBD5E1] text-xs font-semibold text-[#64748B]">
                  <th className="py-3.5 pr-4">Facility / Amenity</th>
                  <th className="py-3.5 px-4">Specification</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 pl-4">Campus Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {CORE_AMENITIES.map((item) => (
                  <tr
                    key={item.name}
                    className={item.available ? '' : 'bg-[#FAF5EB]/60'}
                  >
                    <td className="py-4 pr-4 font-semibold text-[#0F1F3D]">
                      {item.name}
                    </td>
                    <td className="py-4 px-4 font-mono text-xs text-[#334155] tabular-nums">
                      {item.countOrSpec}
                    </td>
                    <td className="py-4 px-4">
                      {item.available ? (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#14532D] whitespace-nowrap">
                          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>Available</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9A3412] whitespace-nowrap">
                          <MinusCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>Not Available</span>
                        </span>
                      )}
                    </td>
                    <td className="py-4 pl-4 text-xs leading-relaxed text-[#475569]">
                      {item.notes}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-6 text-xs leading-relaxed text-[#64748B]">
            Note on official score: UDISE+ scores core amenities as Grade A (7/8, 88%). Playground and CWSN Toilet are explicitly reported as currently not available so stakeholders can prioritize future campus development accurately.
          </p>
        </div>
      </section>
    </div>
  );
}

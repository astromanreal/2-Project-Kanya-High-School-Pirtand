import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { PageHeader } from '../components/PageHeader';
import {
  ENROLLMENT_BY_CLASS,
  ENROLLMENT_TOTALS,
  FACULTY_SUMMARY,
  SCHOOL_INFO,
  SOCIAL_CATEGORIES,
} from '../data/schoolData';

const STAGE_BREAKDOWN = [
  { stage: 'Secondary (Classes 9–10)', students: ENROLLMENT_TOTALS.secondaryTotal, share: 58 },
  { stage: 'Higher Secondary (Classes 11–12)', students: ENROLLMENT_TOTALS.higherSecondaryTotal, share: 42 },
];

const RTE_COMPARISON = [
  { label: 'Actual PTR', ratio: FACULTY_SUMMARY.ptrActual, color: '#0F1F3D' },
  { label: 'RTE Target PTR', ratio: FACULTY_SUMMARY.ptrTarget, color: '#B47B2B' },
];

export function AcademicsPage() {
  return (
    <div className="page-enter">
      <PageHeader
        sectionLabel="02 · Academics & Enrollment"
        title="Session 2025–26 Enrollment, Equity & Faculty Profile"
        subtitle="Transparent academic data covering class-wise gender balance, social category representation, regular teaching strength, and Right to Education (RTE) benchmark context."
        metaLine={`Board: ${SCHOOL_INFO.board} · Medium: ${SCHOOL_INFO.medium} · Source: ${SCHOOL_INFO.udiseUpdatedLabel}`}
      />

      {/* High-level Enrollment Summary Row */}
      <section className="border-b border-[#0F1F3D]/10 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            <div className="border border-[#E2E8F0] bg-[#F8F9FC] p-5">
              <p className="text-xs font-medium text-[#64748B]">Total Enrollment</p>
              <p className="mt-2 font-mono text-3xl font-semibold text-[#0F1F3D] tabular-nums">
                {ENROLLMENT_TOTALS.total}
              </p>
              <p className="mt-1 text-xs text-[#475569]">
                {ENROLLMENT_TOTALS.boys} Boys · {ENROLLMENT_TOTALS.girls} Girls
              </p>
            </div>
            <div className="border border-[#E2E8F0] bg-[#F8F9FC] p-5">
              <p className="text-xs font-medium text-[#64748B]">Gender Ratio</p>
              <p className="mt-2 font-mono text-3xl font-semibold text-[#0F1F3D] tabular-nums">
                {ENROLLMENT_TOTALS.genderRatio}:100
              </p>
              <p className="mt-1 text-xs text-[#475569]">
                Girls per 100 Boys (53.5% Girls)
              </p>
            </div>
            <div className="border border-[#E2E8F0] bg-[#F8F9FC] p-5">
              <p className="text-xs font-medium text-[#64748B]">Secondary (9–10)</p>
              <p className="mt-2 font-mono text-3xl font-semibold text-[#0F1F3D] tabular-nums">
                {ENROLLMENT_TOTALS.secondaryTotal}
              </p>
              <p className="mt-1 text-xs text-[#475569]">
                58% of total campus strength
              </p>
            </div>
            <div className="border border-[#E2E8F0] bg-[#F8F9FC] p-5">
              <p className="text-xs font-medium text-[#64748B]">Higher Sec. (11–12)</p>
              <p className="mt-2 font-mono text-3xl font-semibold text-[#0F1F3D] tabular-nums">
                {ENROLLMENT_TOTALS.higherSecondaryTotal}
              </p>
              <p className="mt-1 text-xs text-[#475569]">
                42% of total campus strength
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Class-wise Enrollment Chart & Table */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-widest text-[#9C6820] uppercase">
            Class-Wise Distribution
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0F1F3D]">
            Enrollment by Class &amp; Gender (Session 2025–26)
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">
            Girls outnumber boys across every single grade level from Class 9 through Class 12, reflecting strong community retention from our Project Kanya mandate.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Grouped Bar Chart */}
          <div className="border border-[#E2E8F0] bg-white p-6 lg:col-span-7">
            <h3 className="text-sm font-semibold text-[#0F1F3D]">
              Boys vs. Girls Enrollment by Class
            </h3>
            <p className="mt-1 text-xs text-[#64748B]">
              Student headcount across Classes 9 to 12 (Total: 757)
            </p>
            <div className="mt-6 h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={[...ENROLLMENT_BY_CLASS]}
                  margin={{ top: 8, right: 12, left: -12, bottom: 4 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                  <XAxis
                    dataKey="className"
                    tick={{ fill: '#334155', fontSize: 12 }}
                    axisLine={{ stroke: '#CBD5E1' }}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: '#64748B', fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #CBD5E1',
                      borderRadius: '2px',
                      fontSize: '12px',
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '12px' }} />
                  <Bar dataKey="boys" name="Boys" fill="#0F1F3D" radius={[2, 2, 0, 0]} maxBarSize={36} />
                  <Bar dataKey="girls" name="Girls" fill="#B47B2B" radius={[2, 2, 0, 0]} maxBarSize={36} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Class-wise Data Table */}
          <div className="flex flex-col justify-between border border-[#E2E8F0] bg-white p-6 lg:col-span-5">
            <div>
              <h3 className="text-sm font-semibold text-[#0F1F3D]">
                Official Class-Wise Register
              </h3>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#CBD5E1] text-xs font-semibold text-[#64748B]">
                      <th className="py-2.5 pr-3">Class</th>
                      <th className="py-2.5 text-right">Boys</th>
                      <th className="py-2.5 text-right">Girls</th>
                      <th className="py-2.5 pl-3 text-right">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0]">
                    {ENROLLMENT_BY_CLASS.map((row) => (
                      <tr key={row.className}>
                        <td className="py-3 pr-3 font-medium text-[#0F1F3D]">
                          {row.className}
                        </td>
                        <td className="py-3 text-right font-mono text-[#334155] tabular-nums">
                          {row.boys}
                        </td>
                        <td className="py-3 text-right font-mono text-[#334155] tabular-nums">
                          {row.girls}
                        </td>
                        <td className="py-3 pl-3 text-right font-mono font-semibold text-[#0F1F3D] tabular-nums">
                          {row.total}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="border-t-2 border-[#0F1F3D] bg-[#F8F9FC]">
                      <td className="py-3 pl-2 pr-3 font-semibold text-[#0F1F3D]">
                        Total
                      </td>
                      <td className="py-3 text-right font-mono font-semibold text-[#0F1F3D] tabular-nums">
                        {ENROLLMENT_TOTALS.boys}
                      </td>
                      <td className="py-3 text-right font-mono font-semibold text-[#0F1F3D] tabular-nums">
                        {ENROLLMENT_TOTALS.girls}
                      </td>
                      <td className="py-3 pl-3 pr-2 text-right font-mono font-semibold text-[#0F1F3D] tabular-nums">
                        {ENROLLMENT_TOTALS.total}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>

            {/* Secondary vs Higher Secondary bar */}
            <div className="mt-6 border-t border-[#E2E8F0] pt-5">
              <p className="text-xs font-semibold text-[#0F1F3D]">
                Stage Balance: 9–10 vs. 11–12
              </p>
              <div className="mt-3 space-y-3">
                {STAGE_BREAKDOWN.map((item) => (
                  <div key={item.stage}>
                    <div className="flex items-center justify-between text-xs text-[#475569]">
                      <span>{item.stage}</span>
                      <span className="font-mono font-medium text-[#0F1F3D] tabular-nums">
                        {item.students} ({item.share}%)
                      </span>
                    </div>
                    <div className="mt-1.5 h-2 w-full overflow-hidden bg-[#E2E8F0]">
                      <div
                        className={`h-full ${
                          item.share > 50 ? 'bg-[#0F1F3D]' : 'bg-[#B47B2B]'
                        }`}
                        style={{ width: `${item.share}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Category Breakdown */}
      <section className="border-y border-[#0F1F3D]/10 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-widest text-[#9C6820] uppercase">
              Inclusive Demographics
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0F1F3D]">
              Social Category Breakdown
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              Scheduled Tribe (ST) learners represent 52% of total enrollment (392 students), followed by OBC (39%), SC (8%), and General (1%).
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Donut Chart */}
            <div className="border border-[#E2E8F0] bg-[#F8F9FC] p-6 lg:col-span-5">
              <h3 className="text-sm font-semibold text-[#0F1F3D]">
                Share of Total Enrollment
              </h3>
              <div className="mt-4 h-[260px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={[...SOCIAL_CATEGORIES]}
                      dataKey="total"
                      nameKey="shortLabel"
                      cx="50%"
                      cy="50%"
                      innerRadius={62}
                      outerRadius={96}
                      paddingAngle={2}
                    >
                      {SOCIAL_CATEGORIES.map((entry) => (
                        <Cell key={entry.shortLabel} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value) => {
                        const num = Number(value ?? 0);
                        return [`${num} students (${Math.round((num / 757) * 100)}%)`, 'Enrollment'];
                      }}
                      contentStyle={{
                        backgroundColor: '#FFFFFF',
                        border: '1px solid #CBD5E1',
                        borderRadius: '2px',
                        fontSize: '12px',
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-2 grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-[#334155]">
                {SOCIAL_CATEGORIES.map((entry) => (
                  <div key={entry.shortLabel} className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 shrink-0"
                        style={{ backgroundColor: entry.color }}
                        aria-hidden="true"
                      />
                      <span>{entry.shortLabel}</span>
                    </span>
                    <span className="font-mono font-semibold text-[#0F1F3D] tabular-nums">
                      {entry.share}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Social Category Table */}
            <div className="border border-[#E2E8F0] bg-[#F8F9FC] p-6 lg:col-span-7">
              <h3 className="text-sm font-semibold text-[#0F1F3D]">
                Category-Wise Enrollment Table
              </h3>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#CBD5E1] text-xs font-semibold text-[#64748B]">
                      <th className="py-2.5 pr-3">Social Category</th>
                      <th className="py-2.5 text-right">Boys</th>
                      <th className="py-2.5 text-right">Girls</th>
                      <th className="py-2.5 text-right">Total</th>
                      <th className="py-2.5 pl-3 text-right">Share</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0]">
                    {SOCIAL_CATEGORIES.map((row) => (
                      <tr key={row.shortLabel}>
                        <td className="py-3.5 pr-3 font-medium text-[#0F1F3D]">
                          {row.category}
                        </td>
                        <td className="py-3.5 text-right font-mono text-[#334155] tabular-nums">
                          {row.boys}
                        </td>
                        <td className="py-3.5 text-right font-mono text-[#334155] tabular-nums">
                          {row.girls}
                        </td>
                        <td className="py-3.5 text-right font-mono font-semibold text-[#0F1F3D] tabular-nums">
                          {row.total}
                        </td>
                        <td className="py-3.5 pl-3 text-right font-mono text-[#475569] tabular-nums">
                          {row.share}%
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="border-t-2 border-[#0F1F3D] bg-white">
                      <td className="py-3 pl-2 pr-3 font-semibold text-[#0F1F3D]">
                        Total Enrolled
                      </td>
                      <td className="py-3 text-right font-mono font-semibold text-[#0F1F3D] tabular-nums">
                        {ENROLLMENT_TOTALS.boys}
                      </td>
                      <td className="py-3 text-right font-mono font-semibold text-[#0F1F3D] tabular-nums">
                        {ENROLLMENT_TOTALS.girls}
                      </td>
                      <td className="py-3 text-right font-mono font-semibold text-[#0F1F3D] tabular-nums">
                        {ENROLLMENT_TOTALS.total}
                      </td>
                      <td className="py-3 pl-3 pr-2 text-right font-mono font-semibold text-[#0F1F3D] tabular-nums">
                        100%
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-[#64748B]">
                Over 90% of students belong to ST and OBC communities. SC girls (43) outnumber SC boys (20) by more than 2:1.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Faculty Summary & Transparent RTE Benchmark Context */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-widest text-[#9C6820] uppercase">
            Faculty &amp; Public Benchmarks
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0F1F3D]">
            Teaching Staff &amp; Transparent RTE Context
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">
            Presenting staffing strength and infrastructure load honestly supports informed district planning and resource allocation.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Faculty Breakdown */}
          <div className="border border-[#E2E8F0] bg-white p-7 lg:col-span-6">
            <h3 className="font-serif text-xl font-semibold text-[#0F1F3D]">
              Regular Faculty Summary
            </h3>
            <dl className="mt-6 divide-y divide-[#E2E8F0] border-t border-[#E2E8F0]">
              <div className="flex items-baseline justify-between py-3.5">
                <dt className="text-sm text-[#475569]">Total Regular Teachers</dt>
                <dd className="font-mono text-lg font-semibold text-[#0F1F3D] tabular-nums">
                  {FACULTY_SUMMARY.regularTeachers}
                </dd>
              </div>
              <div className="flex items-baseline justify-between py-3.5">
                <dt className="text-sm text-[#475569]">Male / Female Teachers</dt>
                <dd className="font-mono text-sm font-semibold text-[#0F1F3D] tabular-nums">
                  {FACULTY_SUMMARY.maleTeachers} Male · {FACULTY_SUMMARY.femaleTeachers} Female
                </dd>
              </div>
              <div className="flex items-baseline justify-between py-3.5">
                <dt className="text-sm text-[#475569]">Contract / Para Teachers</dt>
                <dd className="font-mono text-sm font-semibold text-[#0F1F3D] tabular-nums">
                  {FACULTY_SUMMARY.contractParaTeachers}
                </dd>
              </div>
              <div className="flex items-baseline justify-between py-3.5">
                <dt className="text-sm text-[#475569]">Computer-Trained Teachers</dt>
                <dd className="font-mono text-sm font-semibold text-[#0F1F3D] tabular-nums">
                  {FACULTY_SUMMARY.computerTrained} of {FACULTY_SUMMARY.totalTeachers}
                </dd>
              </div>
              <div className="flex items-baseline justify-between py-3.5">
                <dt className="text-sm text-[#475569]">Good-Condition Classrooms</dt>
                <dd className="font-mono text-sm font-semibold text-[#0F1F3D] tabular-nums">
                  {FACULTY_SUMMARY.classroomsGood} / {FACULTY_SUMMARY.classroomsTotal} Classrooms
                </dd>
              </div>
            </dl>
          </div>

          {/* RTE Benchmark Chart */}
          <div className="border border-[#E2E8F0] bg-white p-7 lg:col-span-6">
            <h3 className="font-serif text-xl font-semibold text-[#0F1F3D]">
              RTE Norm Comparison
            </h3>
            <p className="mt-1.5 text-sm text-[#475569]">
              Pupil-Teacher Ratio (PTR) stands at{' '}
              <strong className="font-mono font-semibold text-[#0F1F3D] tabular-nums">
                151:1
              </strong>{' '}
              versus the{' '}
              <strong className="font-mono font-semibold text-[#0F1F3D] tabular-nums">
                30:1
              </strong>{' '}
              RTE target, alongside approximately{' '}
              <strong className="font-mono font-semibold text-[#0F1F3D] tabular-nums">
                126 students
              </strong>{' '}
              per classroom across 6 rooms.
            </p>

            <div className="mt-6 h-[170px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  layout="vertical"
                  data={RTE_COMPARISON}
                  margin={{ top: 4, right: 28, left: 20, bottom: 4 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" horizontal={false} />
                  <XAxis type="number" domain={[0, 170]} tick={{ fill: '#64748B', fontSize: 12 }} />
                  <YAxis
                    type="category"
                    dataKey="label"
                    width={108}
                    tick={{ fill: '#0F1F3D', fontSize: 12, fontWeight: 500 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    formatter={(val) => [`${val}:1`, 'Students per Teacher']}
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #CBD5E1',
                      borderRadius: '2px',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="ratio" radius={[0, 2, 2, 0]} maxBarSize={28}>
                    {RTE_COMPARISON.map((entry) => (
                      <Cell key={entry.label} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-4 border-t border-[#E2E8F0] pt-4 text-xs leading-relaxed text-[#64748B]">
              Priority planning note: Additional regular teaching posts and expanded classroom capacity would directly lower PTR from 151:1 and ease room density of ~126 students per room.
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

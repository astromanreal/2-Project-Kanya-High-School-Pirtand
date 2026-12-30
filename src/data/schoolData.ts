export type PageId =
  | 'home'
  | 'about'
  | 'academics'
  | 'facilities'
  | 'events'
  | 'alumni'
  | 'contact';

export const SCHOOL_IMAGES = {
  campusHero: '/src/assets/images/hero_school_campus_1798607739113.jpg',
  scienceIctLab: '/src/assets/images/school_science_ict_lab_1798607738527.jpg',
  libraryHall: '/src/assets/images/school_library_hall_1798607739337.jpg',
  boardExamWorkshop: '/src/assets/images/board_exam_workshop_1798607741197.jpg',
  scienceExhibition: '/src/assets/images/student_science_exhibition_1798607738623.jpg',
} as const;

export const SCHOOL_INFO = {
  name: 'Upgraded +2 Project Kanya High School Pirtand',
  shortName: 'Project Kanya +2',
  officialRecordName: 'UPGRADED +2 PROJECT KANYA HS PIRTAND',
  udiseCode: '20061000102',
  established: 1982,
  board: 'JAC State Board',
  medium: 'Hindi & English',
  classesRange: 'Classes 9 to 12',
  schoolType: 'Co-educational · Non-residential · Rural Campus',
  department: 'Department of Education, Jharkhand',
  principalName: 'Ashish Kumar Mandilwar',
  principalTitle: 'Principal / Headmaster',
  // Set principalPhotoUrl to a real photo path (e.g. '/images/principal.jpg') when ready.
  principalPhotoUrl: '',
  addressLine: 'AT-Pirtand, Block-Pirtand, Dist-Giridih, PIN-825108',
  villagePanchayat: 'Chirki',
  cluster: 'GOVT MS CHIRKI',
  block: 'Pirtand',
  district: 'Giridih',
  state: 'Jharkhand',
  constituency: 'Giridih',
  pin: '825108',
  status: 'Operational',
  sessionYear: '2025–26',
  shiftStatus: 'Non-Shift',
  minorityStatus: 'Non-Minority',
  cwsnStatus: 'Non-CWSN',
  email: 'pghspirtand1982@gmail.com',
  udiseUpdatedLabel: 'UDISE+ (2025–26, updated 13 Nov 2026)',
  coordinates: {
    campus: { lat: 24.0480105, lng: 86.1617957 },
    udiseGeoTag: { lat: 24.042047, lng: 86.161598 },
  },
  directionsUrl:
    'https://www.google.com/maps/place/Project+Girls+High+School+%2B+2+Pirtand/@24.0480318,86.1592064,898m/data=!3m1!1e3!4m6!3m5!1s0x39f407cbdf5ed3bd:0x3711b320153be9b0!8m2!3d24.0480105!4d86.1617957!16s%2Fg%2F11h37n5kmn',
} as const;

export const ADMIN_DETAILS = [
  { label: 'Official Record Name', value: SCHOOL_INFO.officialRecordName, mono: false },
  { label: 'UDISE+ Code', value: SCHOOL_INFO.udiseCode, mono: true },
  { label: 'Year Established', value: '1982', mono: true },
  { label: 'Operational Status', value: SCHOOL_INFO.status, mono: false },
  { label: 'Session Year', value: SCHOOL_INFO.sessionYear, mono: true },
  { label: 'Board Affiliation', value: 'Jharkhand Academic Council (JAC) State Board', mono: false },
  { label: 'Medium of Instruction', value: 'Hindi & English (Bilingual)', mono: false },
  { label: 'Classes Offered', value: 'Classes 9 to 12 (Secondary & +2)', mono: false },
  { label: 'School Profile', value: 'Co-educational · Non-residential · Rural Campus', mono: false },
  { label: 'Shift / Minority / CWSN', value: 'Non-Shift · Non-Minority · Non-CWSN', mono: false },
  { label: 'Location / AT', value: 'AT-Pirtand', mono: false },
  { label: 'Village & Panchayat', value: 'Chirki', mono: false },
  { label: 'Cluster', value: 'GOVT MS CHIRKI', mono: false },
  { label: 'Block & District', value: 'Pirtand Block, Giridih District, Jharkhand', mono: false },
  { label: 'Assembly & Parliamentary', value: 'Giridih', mono: false },
  { label: 'Postal Code (PIN)', value: '825108', mono: true },
] as const;

export const ENROLLMENT_BY_CLASS = [
  { className: 'Class 9', level: 'Secondary', boys: 89, girls: 101, total: 190 },
  { className: 'Class 10', level: 'Secondary', boys: 120, girls: 132, total: 252 },
  { className: 'Class 11', level: 'Higher Secondary (+2)', boys: 84, girls: 89, total: 173 },
  { className: 'Class 12', level: 'Higher Secondary (+2)', boys: 59, girls: 83, total: 142 },
] as const;

export const ENROLLMENT_TOTALS = {
  total: 757,
  boys: 352,
  girls: 405,
  genderRatio: 115, // girls per 100 boys
  secondaryTotal: 442, // Classes 9–10
  higherSecondaryTotal: 315, // Classes 11–12
} as const;

export const SOCIAL_CATEGORIES = [
  { category: 'ST (Scheduled Tribe)', shortLabel: 'ST', boys: 184, girls: 208, total: 392, share: 52, color: '#0F1F3D' },
  { category: 'OBC (Other Backward Class)', shortLabel: 'OBC', boys: 143, girls: 149, total: 292, share: 39, color: '#B47B2B' },
  { category: 'SC (Scheduled Caste)', shortLabel: 'SC', boys: 20, girls: 43, total: 63, share: 8, color: '#3B6496' },
  { category: 'General', shortLabel: 'General', boys: 5, girls: 5, total: 10, share: 1, color: '#8A9BB5' },
] as const;

export const FACULTY_SUMMARY = {
  totalTeachers: 5,
  regularTeachers: 5,
  contractParaTeachers: 0,
  maleTeachers: 2,
  femaleTeachers: 3,
  computerTrained: 2,
  ptrActual: 151,
  ptrTarget: 30,
  classroomsTotal: 6,
  classroomsGood: 6,
  studentsPerRoom: 126,
} as const;

export const LEARNING_TOOLS = [
  {
    name: 'Library',
    category: 'Academic Archive',
    status: 'Available',
    detail: 'Dedicated reference and textbook reading collection supporting bilingual Hindi and English coursework across Classes 9 to 12.',
    image: SCHOOL_IMAGES.libraryHall,
  },
  {
    name: 'ICT Lab',
    category: 'Digital Literacy',
    status: 'Available',
    detail: 'Equipped computer instruction facility enabling practical digital skills, JAC syllabus support, and teacher-led presentations.',
    image: SCHOOL_IMAGES.scienceIctLab,
  },
  {
    name: 'Science Lab',
    category: 'Practical Learning',
    status: 'Available',
    detail: 'Working laboratory space supporting secondary and +2 science demonstrations, experiments, and board practical preparation.',
    image: SCHOOL_IMAGES.scienceIctLab,
  },
  {
    name: 'Internet Connectivity',
    category: 'Connected Campus',
    status: 'Available',
    detail: 'Active internet access on campus supporting UDISE+ reporting, digital learning portals, and administrative coordination.',
    image: null,
  },
] as const;

export interface AmenityItem {
  name: string;
  countOrSpec: string;
  available: boolean;
  notes: string;
}

export const CORE_AMENITIES: AmenityItem[] = [
  {
    name: 'Electricity Connection',
    countOrSpec: 'Functional',
    available: true,
    notes: 'Power supply connected across classrooms, labs, and administrative offices.',
  },
  {
    name: 'Drinking Water',
    countOrSpec: 'Functional',
    available: true,
    notes: 'Safe drinking water access provided on campus for students and staff.',
  },
  {
    name: 'Girls Toilets',
    countOrSpec: '3 Units',
    available: true,
    notes: 'Dedicated sanitation units supporting the 405 enrolled girl students.',
  },
  {
    name: 'Boys Toilets',
    countOrSpec: '3 Units',
    available: true,
    notes: 'Dedicated sanitation units serving the 352 enrolled boy students.',
  },
  {
    name: 'Ramp & Handrails',
    countOrSpec: 'Installed',
    available: true,
    notes: 'Barrier-free entry access with handrails for safer movement into the building.',
  },
  {
    name: 'Pucca Boundary Wall',
    countOrSpec: 'Secured',
    available: true,
    notes: 'Permanent masonry perimeter wall safeguarding the rural campus grounds.',
  },
  {
    name: 'Classrooms in Good Condition',
    countOrSpec: '6 / 6 Good',
    available: true,
    notes: 'All six instructional classrooms are recorded in good structural condition.',
  },
  {
    name: 'Playground',
    countOrSpec: 'Not Available',
    available: false,
    notes: 'Transparently recorded as currently unavailable under UDISE+ 2025–26.',
  },
  {
    name: 'CWSN Toilet',
    countOrSpec: 'Not Available',
    available: false,
    notes: 'Accessible CWSN-specific toilet unit is currently not available on campus.',
  },
];

export type EventCategory = 'all' | 'academics' | 'science' | 'wellbeing';

export interface SchoolProgram {
  id: string;
  category: Exclude<EventCategory, 'all'>;
  categoryLabel: string;
  title: string;
  audience: string;
  cadence: string;
  summary: string;
  highlights: string[];
  image?: string;
}

export const SCHOOL_PROGRAMS: SchoolProgram[] = [
  {
    id: 'board-exam-workshops',
    category: 'academics',
    categoryLabel: 'Academics & Careers',
    title: 'Board Exam Preparation Workshops',
    audience: 'Classes 10 & 12',
    cadence: 'Pre-Board & Annual Revision Term',
    summary:
      'Focused revision clinics led by regular faculty to strengthen JAC matriculation and intermediate exam writing, time management, and bilingual conceptual clarity.',
    highlights: [
      'Structured model-paper reviews and marking scheme orientation',
      'Dedicated doubt-clearing sessions for science, mathematics, and languages',
      'Individual study pacing for rural learners ahead of board schedules',
    ],
    image: SCHOOL_IMAGES.boardExamWorkshop,
  },
  {
    id: 'career-counseling',
    category: 'academics',
    categoryLabel: 'Academics & Careers',
    title: 'Career & Higher-Education Counseling',
    audience: 'Classes 11 & 12 (+2)',
    cadence: 'Annual Guidance Cycle',
    summary:
      'Practical orientation helping graduating students navigate college admissions, scholarship portals, vocational training routes, and competitive public examinations.',
    highlights: [
      'Guidance on Jharkhand state and central higher-education scholarships',
      'Stream-wise pathway mapping across arts, science, commerce, and polytechnics',
      'Awareness of public service, teaching, nursing, and technical training options',
    ],
  },
  {
    id: 'science-exhibitions',
    category: 'science',
    categoryLabel: 'Science & Culture',
    title: 'School Science Exhibitions',
    audience: 'Classes 9 to 12',
    cadence: 'Annual Campus Exhibition',
    summary:
      'Student-built working models and laboratory demonstrations celebrating inquiry around rural energy, water conservation, agriculture, and everyday physics.',
    highlights: [
      'Hands-on solar, rainwater harvesting, and environmental models',
      'Collaborative team presentations judged on clarity and real-world relevance',
      'Integration with the campus Science Lab and ICT Lab resources',
    ],
    image: SCHOOL_IMAGES.scienceExhibition,
  },
  {
    id: 'cultural-events',
    category: 'science',
    categoryLabel: 'Science & Culture',
    title: 'Cultural Events & National Observances',
    audience: 'All Students & Community',
    cadence: 'Annual Academic Calendar',
    summary:
      'Celebrations honoring Jharkhand heritage, literary expression in Hindi and English, Republic Day, Independence Day, Teachers’ Day, and student stage confidence.',
    highlights: [
      'Bilingual debate, essay writing, and poetry recitations',
      'Traditional folk music and regional cultural showcases',
      'Civic assemblies bringing parents and village elders to campus',
    ],
  },
  {
    id: 'health-hygiene-drives',
    category: 'wellbeing',
    categoryLabel: 'Health & Empowerment',
    title: 'Health, Nutrition & Hygiene Drives',
    audience: 'All Students',
    cadence: 'Periodic Campus Drives',
    summary:
      'School-wide awareness sessions reinforcing safe drinking water practices, personal and menstrual hygiene, adolescent nutrition, and campus sanitation upkeep.',
    highlights: [
      'Preventive health and seasonal wellness briefings with local clinics',
      'Student sanitation stewardship aligned with dedicated girls’ and boys’ toilets',
      'Awareness on nutrition, hydration, and regular attendance during exams',
    ],
  },
  {
    id: 'girls-empowerment',
    category: 'wellbeing',
    categoryLabel: 'Health & Empowerment',
    title: 'Girls’ Empowerment & Retention Programs',
    audience: 'Girl Students (405 Enrolled)',
    cadence: 'Year-Round Initiative',
    summary:
      'Honoring the school’s historic Project Kanya mission, dedicated mentorship supports female enrollment, safety, digital confidence, and +2 completion.',
    highlights: [
      'Mentorship reinforcing the school’s 115:100 girls-to-boys enrollment ratio',
      'Confidence-building leadership roles across assemblies and academic clubs',
      'Parent outreach supporting uninterrupted transition from Class 10 to Class 12',
    ],
  },
];

export type AlumniTrack = 'all' | 'higher-studies' | 'public-service' | 'healthcare' | 'teaching' | 'stem' | 'enterprise';

export interface AlumniSlot {
  id: string;
  slotLabel: string;
  initials: string;
  namePlaceholder: string;
  batchPlaceholder: string;
  track: Exclude<AlumniTrack, 'all'>;
  trackLabel: string;
  currentRole: string;
  institution: string;
  profileNote: string;
}

export const ALUMNI_SLOTS: AlumniSlot[] = [
  {
    id: 'alumni-slot-01',
    slotLabel: 'Record Slot 01',
    initials: 'I',
    namePlaceholder: 'Alumnus / Alumna Name',
    batchPlaceholder: 'Batch Year (e.g., 2016)',
    track: 'higher-studies',
    trackLabel: 'Higher Education',
    currentRole: 'Undergraduate / Postgraduate Scholar',
    institution: 'University or College Name',
    profileNote: 'Reserved entry for verified academic trajectory, degree program, and message for current Classes 9–12 students.',
  },
  {
    id: 'alumni-slot-02',
    slotLabel: 'Record Slot 02',
    initials: 'II',
    namePlaceholder: 'Alumnus / Alumna Name',
    batchPlaceholder: 'Batch Year (e.g., 2018)',
    track: 'teaching',
    trackLabel: 'Teaching & Education',
    currentRole: 'Educator / Academic Mentor',
    institution: 'School or Department Name',
    profileNote: 'Reserved entry for former Project Kanya learners serving in primary, secondary, or higher education across Jharkhand.',
  },
  {
    id: 'alumni-slot-03',
    slotLabel: 'Record Slot 03',
    initials: 'III',
    namePlaceholder: 'Alumnus / Alumna Name',
    batchPlaceholder: 'Batch Year (e.g., 2019)',
    track: 'healthcare',
    trackLabel: 'Healthcare & Nursing',
    currentRole: 'Nursing / Allied Health Professional',
    institution: 'Hospital or Health Centre',
    profileNote: 'Reserved entry highlighting former students progressing into nursing, pharmacy, and community healthcare roles.',
  },
  {
    id: 'alumni-slot-04',
    slotLabel: 'Record Slot 04',
    initials: 'IV',
    namePlaceholder: 'Alumnus / Alumna Name',
    batchPlaceholder: 'Batch Year (e.g., 2015)',
    track: 'public-service',
    trackLabel: 'Public & Civil Services',
    currentRole: 'Government / Administrative Officer',
    institution: 'District or State Department',
    profileNote: 'Reserved entry for graduates serving in state administration, policing, banking, or rural development departments.',
  },
  {
    id: 'alumni-slot-05',
    slotLabel: 'Record Slot 05',
    initials: 'V',
    namePlaceholder: 'Alumnus / Alumna Name',
    batchPlaceholder: 'Batch Year (e.g., 2020)',
    track: 'stem',
    trackLabel: 'Engineering & Technology',
    currentRole: 'Diploma / Engineering Graduate',
    institution: 'Polytechnic or Technical Institute',
    profileNote: 'Reserved entry showcasing students who built technical foundations in our Science & ICT Labs and advanced to STEM fields.',
  },
  {
    id: 'alumni-slot-06',
    slotLabel: 'Record Slot 06',
    initials: 'VI',
    namePlaceholder: 'Alumnus / Alumna Name',
    batchPlaceholder: 'Batch Year (e.g., 2017)',
    track: 'enterprise',
    trackLabel: 'Commerce & Leadership',
    currentRole: 'Entrepreneur / Community Leader',
    institution: 'Organization or Enterprise Name',
    profileNote: 'Reserved entry recognizing former students contributing through commerce, financial literacy, and local leadership in Giridih.',
  },
];

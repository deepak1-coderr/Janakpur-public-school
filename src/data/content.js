import campus from '../assets/images/campus.webp'
import entrance from '../assets/images/entrance.webp'
import basketball from '../assets/images/basketball.webp'
import buses from '../assets/images/buses.webp'
import assembly from '../assets/images/assembly.webp'
import teachers from '../assets/images/teachers-students.webp'
import staff from '../assets/images/staff-team.webp'
import principal from '../assets/images/principal.webp'
import hero from '../assets/images/hero.webp'
import logo from '../assets/images/logo.webp'
import admission from '../assets/notices/admission.pdf?inline'
import exam from '../assets/notices/exam.pdf?inline'
import holiday from '../assets/notices/holiday.pdf?inline'
import parents from '../assets/notices/parents.pdf?inline'
import sports from '../assets/notices/sports.pdf?inline'

// Stock sample photos (Unsplash). Replace with real JPS photos when available.
const stock = (id, by) => ({ image: `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1000&q=75`, sample: by })

export const img = { hero, campus, entrance, basketball, buses, assembly, teachers, staff, principal, logo }

export const programmes = [
  { title: 'Early Years', level: 'Montessori / PG onwards', text: 'A gentle start built on play, language, numbers and good habits.' },
  { title: 'Primary Education', level: 'Primary classes', text: 'Strong foundations in reading, writing, mathematics and curiosity.' },
  { title: 'Lower Secondary', level: 'Lower secondary classes', text: 'Deeper subject learning, practical work and study discipline.' },
  { title: 'Secondary', level: 'Up to Class 10', text: 'Focused preparation for secondary level examinations.' },
  { title: 'Higher Secondary', level: 'Coming Soon', text: 'Permission has been received for Classes 11 and 12. Classes are expected to begin soon.' },
]

export const facilities = [
  { title: 'Classrooms', image: entrance, text: 'Learning spaces in the school building at Bishwakarma Chowk.' },
  { title: 'Library', ...stock('photo-1771139576882-95890e299938', 'Kevin Grieve'), text: 'A place for reading, reference and quiet study.' },
  { title: 'Science Laboratory', ...stock('photo-1602052577122-f73b9710adba', 'Trnava University'), text: 'Practical learning through observation and experiment.' },
  { title: 'Computer Laboratory', ...stock('photo-1569653402334-2e98fbaa80ee', 'sunrise University'), text: 'Hands-on digital learning.' },
  { title: 'Sports and Playground', image: basketball, text: 'Basketball, cricket, badminton and table tennis.' },
  { title: 'Auditorium', ...stock('photo-1519452575417-564c1401ecc0', 'Nathan Dumlao'), text: 'A venue for programmes, performances and gatherings.' },
  { title: 'School Transport', image: buses, text: 'School buses for students. Routes to be confirmed.' },
  { title: 'Hostel', text: "Separate boys' and girls' hostel blocks. Availability to be confirmed." },
  { title: 'Meals', text: 'Meal options. Details to be confirmed.' },
  { title: 'Drinking Water and Sanitation', text: 'Information to be provided by the school.', pending: true },
]

export const activities = [
  ['Sports and Athletics', 'Basketball, cricket, badminton, table tennis and karate.', basketball],
  ['Cultural Programmes', 'Dance, music and local traditions such as Jhijhiya.', assembly],
  ['Competitions', 'Opportunities to prepare, present and take part.', campus],
  ['Student Clubs', 'Club list to be provided by the school.', entrance],
  ['Creative Activities', 'Art, drama, music and dance classes.', teachers],
  ['Celebrations and Events', 'Parents Day and festival celebrations.', assembly],
]

export const gallery = [
  { src: campus, cat: 'Campus', alt: 'School building and basketball court' },
  { src: assembly, cat: 'School Events', alt: 'Students at a school assembly' },
  { src: basketball, cat: 'Sports', alt: 'Students with a basketball on the court' },
  { src: teachers, cat: 'Activities', alt: 'Two staff members with two young students' },
  { src: staff, cat: 'School Events', alt: 'Staff group in front of the school entrance' },
  { src: entrance, cat: 'Campus', alt: 'Main entrance of the school' },
  { src: buses, cat: 'Campus', alt: 'School buses' },
]

export const notices = [
  { id: 1, title: 'Admission enquiries welcome', date: '2026-12-14', cat: 'Admission', important: true, text: 'Sample: parents may contact the school office about admission.', file: admission },
  { id: 2, title: 'Examination routine', date: '2026-12-08', cat: 'Examination', important: true, text: 'Sample examination routine notice.', file: exam },
  { id: 3, title: 'Parents meeting', date: '2026-12-02', cat: 'General', text: 'Sample invitation to a parents meeting.', file: parents },
  { id: 4, title: 'Holiday notice', date: '2026-11-25', cat: 'Holiday', text: 'Sample holiday announcement.', file: holiday },
  { id: 5, title: 'Sports week', date: '2026-11-18', cat: 'Events', text: 'Sample sports week information.', file: sports },
]

export const news = [
  { slug: 'life-on-campus', type: 'News', featured: true, date: '2026-12-10', title: 'A look at daily life on the JPS campus', image: campus, body: ['This sample article shows how school news will appear on the website.', 'Replace this text with a real story, its date and authorised photographs.'] },
  { slug: 'assembly', type: 'News', date: '2026-11-28', title: 'Coming together at assembly', image: assembly, body: ['Sample article. Assemblies are a time for students to gather as one school.', 'The school can replace this with its own report.'] },
  { slug: 'sports-week', type: 'Event', date: '2027-01-20', title: 'Sample event: Sports Week', image: basketball, body: ['This is a sample event, not a confirmed date.', 'Event schedule, venue and rules go here.'] },
  { slug: 'parents-day', type: 'Event', date: '2027-02-12', title: 'Sample event: Parents Day', image: teachers, body: ['This is a sample event, not a confirmed date.', 'Programme details go here.'] },
]

// Sample calendar entries (AD dates). Replace with the official school calendar.
export const events = [
  ['2026-12-18', 'Programme', 'Sample: Parents meeting'], ['2026-12-25', 'Holiday', 'Sample holiday'],
  ['2027-01-04', 'Academic', 'Sample: Classes resume'], ['2027-01-15', 'Holiday', 'Sample holiday'], ['2027-01-20', 'Programme', 'Sample: Sports Week'],
  ['2027-02-12', 'Programme', 'Sample: Parents Day'], ['2027-02-22', 'Exam', 'Sample: Unit test'],
  ['2027-03-15', 'Exam', 'Sample: Final examination begins'], ['2027-04-01', 'Academic', 'Sample: Result day'],
  ['2027-04-14', 'Holiday', 'Sample: New Year holiday'], ['2027-04-19', 'Academic', 'Sample: New session'],
].map(([date, type, title]) => ({ date, type, title }))

export const faqs = [
  ['Which classes can I enquire about?', 'Play Group to Class 10. Classes 11 and 12 are coming soon; ask the office for the start date.'],
  ['Does the online form secure a seat?', 'No. It is only an enquiry. Admission is completed with the school office.'],
  ['Is there a scholarship?', 'Please contact the school office for current scholarship offers and conditions.'],
  ['Is hostel or transport available?', 'Please confirm current availability, routes and fees with the office.'],
]
export const fmt = (d) => new Date(d + 'T00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })

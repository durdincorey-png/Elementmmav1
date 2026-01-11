import { Metadata } from 'next'
import TimetablePageLayout from '@/components/timetable/TimetablePageLayout'

export const metadata: Metadata = {
  title: 'Full Timetable',
  description: 'View the complete Element Martial Arts class schedule. Over 47 adult classes weekly across MMA, Jiu Jitsu, Boxing, Kickboxing, and Wrestling.',
}

const links = [
  { label: 'Juniors Timetable', href: '/element-juniors-timetable' },
  { label: 'Teens Timetable', href: '/element-teens-timetable' },
  { label: 'Beginner Friendly Adults', href: '/element-beginners-timetable' },
  { label: 'Full Timetable', href: '/element-jj-hq-timetable', active: true },
]

const programInfo = {
  title: 'Full Training Schedule',
  items: [
    'Over 47 adult classes per week',
    'Multiple disciplines: MMA, Kickboxing, Jiu Jitsu, Boxing, Wrestling, Karate',
    'Morning, afternoon, and evening classes',
    'Classes for all skill levels from beginner to advanced',
    'Competition training available',
    'Open mat sessions',
    'Experienced coaches across all disciplines',
  ],
}

export default function FullTimetablePage() {
  return (
    <TimetablePageLayout
      title="Full Timetable"
      description="Complete training schedule with over 47 adult classes per week"
      timetableImageSrc="/assets/images/timetables/fulltimetable.jpg"
      timetableImageAlt="Element Martial Arts Full Class Timetable"
      programInfo={programInfo}
      links={links}
    />
  )
}

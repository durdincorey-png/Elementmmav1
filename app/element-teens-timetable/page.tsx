import { Metadata } from 'next'
import TimetablePageLayout from '@/components/timetable/TimetablePageLayout'

export const metadata: Metadata = {
  title: 'Teens Timetable',
  description: 'View the Element Martial Arts teens class schedule. Bridge program for ages 13+ with access to both junior and adult beginner classes.',
}

const links = [
  { label: 'Juniors Timetable', href: '/element-juniors-timetable' },
  { label: 'Teens Timetable', href: '/element-teens-timetable', active: true },
  { label: 'Beginner Friendly Adults', href: '/element-beginners-timetable' },
  { label: 'Full Timetable', href: '/element-jj-hq-timetable' },
]

const programInfo = {
  title: 'Teens Program Overview',
  items: [
    'For ages 13 years and older',
    'Access to both junior and adult beginner classes',
    'Bridging program for transition to adult classes',
    'Focus on martial arts skill development and proficiency',
    'Builds discipline, focus, and confidence',
    'Advanced students may progress to higher-level classes earlier',
    'Valuable life skills that extend beyond martial arts training',
  ],
}

export default function TeensTimetablePage() {
  return (
    <TimetablePageLayout
      title="Teens Timetable"
      description="Bridge program for teens with access to both junior and adult beginner classes"
      timetableImageSrc="/assets/images/timetables/teenstimetable.jpg"
      timetableImageAlt="Element Teens Class Timetable"
      programInfo={programInfo}
      links={links}
    />
  )
}

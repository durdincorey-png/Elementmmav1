import { Metadata } from 'next'
import TimetablePageLayout from '@/components/timetable/TimetablePageLayout'

export const metadata: Metadata = {
  title: 'Beginner Friendly Adults Timetable',
  description: 'View the Element Martial Arts beginner-friendly class schedule. Over 8 beginner classes weekly designed for those just starting out.',
}

const links = [
  { label: 'Juniors Timetable', href: '/element-juniors-timetable' },
  { label: 'Teens Timetable', href: '/element-teens-timetable' },
  { label: 'Beginner Friendly Adults', href: '/element-beginners-timetable', active: true },
  { label: 'Full Timetable', href: '/element-jj-hq-timetable' },
]

const programInfo = {
  title: 'Beginner Friendly Classes',
  items: [
    'Over 8 beginner-friendly classes each week',
    'Designed for those just starting their martial arts journey',
    'Multiple disciplines: MMA, Kickboxing, Jiu Jitsu, Boxing, Wrestling',
    'Morning and afternoon/evening classes available',
    'Learn fundamentals in a supportive environment',
    'Progress at your own pace with experienced coaches',
    'No experience necessary',
  ],
}

export default function BeginnersTimetablePage() {
  return (
    <TimetablePageLayout
      title="Beginner Friendly Adults Timetable"
      description="Classes designed for those just starting their martial arts journey"
      timetableImageSrc="/assets/images/timetables/adults.jpg"
      timetableImageAlt="Element Beginner Friendly Adults Class Timetable"
      programInfo={programInfo}
      links={links}
    />
  )
}

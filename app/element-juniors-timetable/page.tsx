import { Metadata } from 'next'
import TimetablePageLayout from '@/components/timetable/TimetablePageLayout'

export const metadata: Metadata = {
  title: 'Juniors Timetable',
  description: 'View the Element Martial Arts juniors class schedule. Age-specific classes for Mini Monkeys, Tiny Tigers, Little Lions, and Teens.',
}

const links = [
  { label: 'Juniors Timetable', href: '/element-juniors-timetable', active: true },
  { label: 'Teens Timetable', href: '/element-teens-timetable' },
  { label: 'Beginner Friendly Adults', href: '/element-beginners-timetable' },
  { label: 'Full Timetable', href: '/element-jj-hq-timetable' },
]

const programInfo = {
  title: 'Juniors Program Structure',
  items: [
    'Parents + Kids Class (Toddlers+) - Movement-based games and basic self-defense',
    'Mini Monkeys (3-6 years) - 3x 15-minute segments focusing on attention, motor skills, and technique',
    'Tiny Tigers (6-9 years) - Progressive martial arts training with focus on discipline',
    'Little Lions (9-12 years) - Advanced technique training and skill development',
    'Teens - Bridge program with access to junior and adult beginner classes',
    'Advanced students may progress to higher-level classes earlier',
  ],
}

export default function JuniorsTimetablePage() {
  return (
    <TimetablePageLayout
      title="Juniors Timetable"
      description="Age-specific classes designed to meet developmental needs at different stages"
      timetableImageSrc="/assets/images/timetables/juniortimetable.jpg"
      timetableImageAlt="Element Juniors Class Timetable"
      programInfo={programInfo}
      links={links}
    />
  )
}

import { Metadata } from 'next'
import Hero from '@/components/sections/Hero'
import Section from '@/components/ui/Section'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms and conditions for Element Martial Arts + Fitness membership.',
}

const sections = [
  {
    title: 'Updates & Termination',
    content: 'Element Martial Arts may update changes to this agreement at any time. Members have 30-day termination rights if they do not accept modifications to this agreement.',
  },
  {
    title: 'Code of Conduct & Policies',
    content: 'Members must follow facility policies and the Element Code of Conduct, which may be amended periodically. Failure to comply may result in suspension or termination of membership.',
  },
  {
    title: 'Membership Suspension',
    content: 'Members may request up to one month suspension with 14 days\' notice, subject to facility policies. Please refer to our Pause/Cancellation Policy for full details.',
  },
  {
    title: 'Payment Terms',
    content: 'Membership fees are due in advance. Late payments (over 5 days) incur administrative fees and potential interest, plus possible facility access suspension until the account is brought current.',
  },
  {
    title: 'Image Use',
    content: 'Photos and videos from training or competitions may be used for promotional purposes without compensation. Images cannot be removed once incorporated into marketing materials. If you wish to opt out of photo/video use, please notify staff in writing.',
  },
  {
    title: 'Privacy',
    content: 'Contact information will not be shared with third parties commercially. However, members may receive team-related communications, event notifications, and important updates from Element Martial Arts.',
  },
  {
    title: 'Health Warranty',
    content: 'Members confirm they are in good physical and mental condition and have not received any medical advice contraindicating participation in contact sports. Members should consult their physician before beginning any exercise program.',
  },
  {
    title: 'Assumption of Risk',
    content: 'Participants acknowledge that martial arts training involves inherent risks including but not limited to serious injury, disability, or death. Members assume all such risks except those caused by facility negligence. By participating, you acknowledge understanding and accepting these risks.',
  },
  {
    title: 'Liability Release',
    content: 'Members release Element Martial Arts from claims except those arising from negligent acts. Facility liability is capped at insurer recovery amounts ($20 million coverage). This release is binding on the member and their heirs, executors, and administrators.',
  },
  {
    title: 'Medical Authorization',
    content: 'If incapacitated, members authorize emergency contact notification and medical assistance. The participant assumes all costs associated with emergency medical treatment. Please ensure your emergency contact information is kept up to date.',
  },
  {
    title: 'Minor Participants',
    content: 'Parents and guardians guarantee minors\' compliance with all rules and policies. They consent to participation on behalf of the minor and remain responsible for children under 13 at all times while on the premises.',
  },
  {
    title: 'Facility Rules',
    content: 'Members must adhere to all posted facility rules, including hygiene requirements, dress code, and equipment usage guidelines. Management reserves the right to refuse entry or remove any person who violates these rules.',
  },
  {
    title: 'Property',
    content: 'Element Martial Arts is not responsible for lost, stolen, or damaged personal property. Members are advised to secure valuables in provided lockers and not to leave belongings unattended.',
  },
  {
    title: 'Governing Law',
    content: 'This agreement is governed by the laws of South Australia. Any disputes shall be resolved in the courts of South Australia.',
  },
]

export default function TermsOfServicePage() {
  return (
    <>
      <Hero
        title="Terms of Service"
        description="Membership terms and conditions"
        size="sm"
      />

      <Section background="darker" padding="lg">
        <div className="max-w-4xl mx-auto">
          <div className="bg-dark-50 rounded-2xl border border-gray-800 overflow-hidden">
            <div className="p-8 md:p-12">
              <p className="text-gray-300 mb-8">
                By becoming a member of Element Martial Arts + Fitness, you agree to the following terms and conditions.
                Please read these carefully before signing up.
              </p>

              <div className="space-y-8">
                {sections.map((section, index) => (
                  <div key={section.title} className="border-b border-gray-800 pb-8 last:border-0 last:pb-0">
                    <h3 className="text-lg font-bold text-white mb-3 flex items-start gap-3">
                      <span className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center flex-shrink-0 text-sm font-bold">
                        {index + 1}
                      </span>
                      {section.title}
                    </h3>
                    <p className="text-gray-400 ml-11">{section.content}</p>
                  </div>
                ))}
              </div>

              <div className="mt-12 p-6 bg-primary/10 rounded-xl border border-primary/20">
                <h3 className="text-lg font-bold text-white mb-2">Questions?</h3>
                <p className="text-gray-400">
                  If you have any questions about these terms, please contact us before signing up.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}

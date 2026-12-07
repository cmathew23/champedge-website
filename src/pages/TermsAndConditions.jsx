import Navbar from "../components/layout/Navbar.jsx";
import Footer from "../components/layout/Footer.jsx";

const sections = [
  {
    title: "1. Acceptance of Terms",
    content:
      "These Terms govern use of the ChampEdge website (https://champedge.ai), the PeakFlow web application (https://app.champedge.ai), future mobile applications where available, and associated services operated by ChampEdge Technologies Private Limited (\"ChampEdge\", \"we\", \"our\" or \"us\"). By registering, expressly accepting these Terms or contracting for services, you agree to the applicable Terms. If you do not agree, do not register for or use the relevant services.",
  },
  {
    title: "2. About PeakFlow",
    content:
      "PeakFlow supports athlete profiling, personalised skills training, nutrition, strength and conditioning, training and performance monitoring, movement and video analysis, wearable integration, AI-assisted recommendations and coach-athlete communication. Features vary by sport, user role, subscription and third-party availability.",
  },
  {
    title: "3. Eligibility and User Accounts",
    content:
      "Persons entering into an agreement must be legally competent to contract. Users under 18 may access eligible services through appropriate parental or legal guardian authorisation and supervision, subject to applicable restrictions. Users must provide accurate information, protect credentials, use authorised accounts and report suspected unauthorised access. Academies and coaches must have permission to submit athlete information.",
  },
  {
    title: "4. Artificial Intelligence and Recommendations",
    content:
      "AI and computer vision assist training plans, analysis and recommendations. Outputs may be inaccurate, incomplete or unsuitable for individual circumstances. Users and qualified professionals must exercise independent judgement and review recommendations before implementation where supervision is required. PeakFlow does not guarantee the accuracy of all automated outputs.",
  },
  {
    title: "5. Health, Fitness and Medical Disclaimer",
    content:
      "PeakFlow is a sports performance and general wellness platform, not a medical device, diagnostic service, emergency system or substitute for medical advice. Exercise, nutrition, recovery and wearable insights should be assessed by appropriately qualified professionals when necessary, particularly for medical conditions, injuries, dietary restrictions or unusual measurements. Stop activities causing pain, dizziness or other concerning symptoms and seek appropriate assistance. Nothing here excludes duties imposed on ChampEdge by law.",
  },
  {
    title: "6. Coach and Academy Responsibilities",
    content:
      "Coaches and institutions remain responsible for their professional services, the suitability of training programmes, age and ability considerations, supervision and duty of care. They must protect athlete confidentiality, access information only for authorised purposes, obtain necessary permissions and avoid unauthorised disclosure. PeakFlow assists rather than replaces professional judgement.",
  },
  {
    title: "7. Wearable Devices and Third-Party Integrations",
    content:
      "Users may voluntarily connect supported services. Measurement accuracy, frequency and availability depend on devices, permissions, connectivity and provider limitations. ChampEdge does not control third-party hardware or service availability. Integrations may change due to provider requirements. Users may withdraw authorisation; health information is governed by our Privacy Policy and applicable provider restrictions.",
  },
  {
    title: "8. Acceptable Use",
    content:
      "Users must not engage in unlawful, fraudulent or harmful activity; access accounts or information without permission; upload content without necessary rights; harass or exploit others; introduce malware; bypass security or subscription controls; unlawfully extract or distribute proprietary content; misrepresent identity or qualifications; or misuse athlete information. We may take proportionate action to protect the service and users.",
  },
  {
    title: "9. Intellectual Property",
    content:
      "PeakFlow software, branding, designs, algorithms, documentation and original content belong to ChampEdge or its licensors. Third-party and open-source components remain subject to their licences. Users receive a limited, non-exclusive right to use the services for authorised personal, professional or institutional purposes. No ownership of platform intellectual property is transferred.",
  },
  {
    title: "10. User Information and Uploaded Content",
    content:
      "Users retain rights they hold in information, photographs, videos and other content they submit. Users grant ChampEdge limited permission to process, store and analyse this content as necessary to deliver authorised services and comply with law. This does not authorise unrestricted publication, personal data sales or general-purpose AI training. Users must have necessary permissions for content involving others. Our Privacy Policy governs personal information.",
  },
  {
    title: "11. Subscriptions, Payments and Service Delivery",
    content:
      "The following policies apply to paid PeakFlow services for individual athletes, coaches, academies, clubs, institutions and other subscribing organisations. Statutory consumer rights remain unaffected.",
  },
  {
    title: "11.1 Payment Policy",
    content:
      "Payments shall be made through authorised payment methods available on the platform.\n\nSubscription charges, applicable taxes and any additional charges shall be disclosed before payment confirmation.\n\nPayments are processed through authorised third-party payment service providers. ChampEdge does not directly store complete card details, UPI PINs or banking credentials.\n\nSubscription activation is subject to successful payment verification.\n\nCustomers may contact ChampEdge for assistance with failed transactions, duplicate payments or incorrect charges.",
  },
  {
    title: "11.2 Subscription Policy",
    content:
      "PeakFlow offers subscription-based access to its digital services for individuals, academies, clubs, institutions and other organisations.\n\nSubscriptions may be offered on a monthly, annual or other mutually agreed basis.\n\nSubscription charges may vary depending on the selected package, number of athletes, features, duration and agreed commercial terms.\n\nAutomatic renewal shall apply only where the customer has authorised recurring payments in accordance with applicable payment regulations.\n\nCustomers shall be informed of applicable changes to subscription charges before renewal.\n\nPromotional, complimentary and trial subscriptions may be subject to additional terms communicated at enrolment.\n\nAccess to paid features may be restricted upon subscription expiry or non-payment.",
  },
  {
    title: "11.3 Refund Policy",
    content:
      "Subscription payments are generally non-refundable once subscribed services have been activated and made available, except where otherwise required by applicable law or agreed contractual terms.\n\nRefunds may be applicable in cases of duplicate payments, incorrect charges, verified billing errors, failure to activate subscribed services or deficient service delivery.\n\nRefund requests shall be submitted to ChampEdge with relevant transaction details using the contact information provided in Section 18.\n\nApproved refunds will ordinarily be initiated within seven business days of approval through the original payment method.\n\nActual credit timelines may vary depending on the payment service provider, issuing bank and payment method.\n\nFailed transactions involving debited amounts shall be resolved in accordance with applicable banking and payment regulations.\n\nNothing in this policy restricts statutory consumer rights.",
  },
  {
    title: "11.4 Cancellation Policy",
    content:
      "Customers may request subscription cancellation at any time through available subscription management facilities or by contacting ChampEdge.\n\nCancellation of a recurring subscription shall prevent subsequent renewal charges, subject to applicable payment processing requirements.\n\nCustomers will ordinarily retain access until the end of the current paid subscription period.\n\nCancellation does not automatically entitle customers to a refund for the remaining subscription period, except where required by applicable law or agreed contractual terms.\n\nAcademy, institutional and enterprise subscriptions may be governed by separately agreed commercial terms.\n\nNo additional cancellation fee shall be charged for standard individual subscriptions.",
  },
  {
    title: "11.5 Service Delivery Policy",
    content:
      "PeakFlow is a digital software-as-a-service (SaaS) platform. No physical products are shipped or delivered as part of a standard software subscription.\n\nIndividual subscriptions will ordinarily be activated immediately following successful payment verification.\n\nAcademy, institutional and enterprise subscriptions may require account configuration, athlete enrolment and onboarding within the timelines communicated to the customer.\n\nCustomers shall receive access to the features and services included in their respective subscription packages.\n\nServices are delivered electronically through the PeakFlow web application and supported mobile applications, where available.\n\nCertain features may depend on compatible devices, internet connectivity, third-party integrations and applicable subscription entitlements.\n\nCustomers experiencing technical issues affecting service activation or delivery may contact ChampEdge for assistance.\n\nWhere subscribed services cannot be delivered as agreed, appropriate remedial action, including refunds where applicable, shall be provided.",
  },
  {
    title: "12. Service Availability and Updates",
    content:
      "We take reasonable measures to maintain reliable services. Interruptions may occur due to maintenance, technical issues, connectivity, third-party availability or events beyond our reasonable control. We may improve or modify features and will communicate material changes to paid entitlements in accordance with applicable contractual and legal obligations.",
  },
  {
    title: "13. Limitation of Liability",
    content:
      "To the extent permitted by law, ChampEdge is not liable for indirect or consequential losses caused by improper use, inaccurate user or third-party information, failure to exercise appropriate judgement, independent decisions based solely on AI outputs, or third-party outages beyond our reasonable control. We do not guarantee sporting, competition or health outcomes. Nothing excludes liability for fraud, wilful misconduct, unlawful processing or other liability that cannot legally be excluded, including applicable liability for personal injury.",
  },
  {
    title: "14. Suspension and Termination",
    content:
      "Users may discontinue use or request account closure. ChampEdge may suspend or terminate access where reasonably necessary for material breaches, fraud, security threats, non-payment or legal requirements. Where practicable, users will receive notice and an opportunity to remedy a breach. Personal information after termination is handled under our Privacy Policy.",
  },
  {
    title: "15. Privacy and Consent",
    content:
      "Our Privacy Policy explains personal information processing. Acceptance of these Terms does not amount to blanket consent for health data or other sensitive processing. Separate consent is required where applicable, including wearable connections, specific health data disclosures and processing of children’s information.",
  },
  {
    title: "16. Governing Law and Disputes",
    content:
      "Indian law governs these Terms. Parties are encouraged to resolve disputes amicably. Subject to statutory rights and mandatory jurisdiction rules, disputes are subject to competent courts in Chennai, Tamil Nadu, India. Consumers retain the right to approach competent consumer commissions and other statutory authorities.",
  },
  {
    title: "17. Changes to Terms",
    content:
      "We may amend these Terms to reflect service, technology, commercial or legal changes. Material changes will be communicated appropriately and renewed acceptance obtained where required.",
  },
  {
    title: "18. Contact and Grievances",
    content:
      "ChampEdge Technologies Private Limited\nIIT Madras Research Park 1F1A\nKanagam Road, Taramani\nChennai 600113, Tamil Nadu, India\n\nGrievance Officer: Mathew Chacko\nDesignation: Founder & CEO\nEmail: champedge.tech@gmail.com\nPhone: +91 9400882145\nWebsite: https://champedge.ai\nPeakFlow web application: https://app.champedge.ai\n\nConsumer complaints will be acknowledged within 48 hours and addressed within one month or the applicable statutory period.",
  },
];

export default function TermsAndConditions() {
  return (
    <>
      <Navbar />
      <main className="bg-white">
        <section className="py-14 md:py-20">
          <div className="container mx-auto min-w-0 max-w-full px-4">
            <div className="mx-auto max-w-3xl">
              <p className="type-eyebrow-brand text-orange-600">Legal</p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
                Terms &amp; Conditions
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600 md:text-lg">
                These Terms govern access to and use of the ChampEdge website
                and PeakFlow applications.
              </p>
              <p className="mt-3 text-sm text-slate-500">
                Last updated: December 7, 2026
              </p>

              <div className="mt-10 space-y-8 md:mt-12">
                {sections.map((section) => (
                  <section key={section.title} className="space-y-3">
                    <h2 className="text-xl font-semibold text-slate-900">
                      {section.title}
                    </h2>
                    <p className="whitespace-pre-line text-base leading-relaxed text-slate-600">
                      {section.content}
                    </p>
                  </section>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

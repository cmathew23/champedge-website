import Navbar from "../components/layout/Navbar.jsx";
import Footer from "../components/layout/Footer.jsx";

const sections = [
  {
    title: "1. Introduction",
    content:
      "ChampEdge Technologies Private Limited (\"ChampEdge\", \"we\", \"our\" or \"us\") is committed to protecting personal information. This Privacy Policy applies to the ChampEdge website (https://champedge.ai), the PeakFlow web application (https://app.champedge.ai), future mobile applications where available, and associated services. PeakFlow is an AI-enabled sports technology platform supporting athlete development, coaching, training planning, performance monitoring and analysis.",
  },
  {
    title: "2. Information We Collect",
    content:
      "Depending on the services used and permissions granted, we may collect:\n\n• Account and profile information: name, age, date of birth, gender, contact details, authentication information and academy or coaching affiliation.\n• Sports information: discipline, skill level, goals, training plans, assessments, competition results, workload, adherence, nutrition, strength and conditioning, coach feedback and communications.\n• Health and wearable information: heart rate, heart rate variability, activity, steps, distance, energy expenditure, sleep, recovery, readiness, body composition, respiratory and other authorised health measurements and historical records.\n• Multimedia: photographs and videos submitted for performance analysis, and derived movement measurements and body landmarks.\n• Technical and transactional information: device and browser details, IP address, usage and diagnostic records, and subscription or billing records where applicable.\n\nWe limit collection to information necessary for the disclosed services.",
  },
  {
    title: "3. How We Use Information",
    content:
      "We process information with consent or another basis permitted by applicable law to operate the platform; personalise skills, nutrition and strength and conditioning plans; monitor training and athletic performance; provide AI-assisted insights and movement analysis; enable authorised coach and athlete collaboration; administer accounts and subscriptions; provide support; protect the service; and fulfil legal obligations. We obtain further consent where required for materially different purposes.",
  },
  {
    title: "4. Artificial Intelligence and Automated Processing",
    content:
      "PeakFlow uses AI, machine learning and computer vision to assist planning, analysis and decision-making. Outputs may contain errors or limitations and should be evaluated against individual circumstances. Where necessary for a requested feature, relevant information may be processed by authorised AI service providers, subject to applicable permissions and contractual safeguards. We do not permit identifiable user information submitted through PeakFlow to be used by service providers for general-purpose model training. Health information from connected wearable services is not used for general-purpose AI training. Any separate research or model development must have an appropriate legal basis and comply with applicable provider restrictions.",
  },
  {
    title: "5. Wearables and Connected Services",
    content:
      "Connecting a third-party health or fitness service is voluntary. With authorisation, PeakFlow retrieves and stores permitted measurements through its hosted Open Wearables integration and synchronises them periodically, including historical data, to provide activity, recovery and performance dashboards. You may decline or withdraw authorisation without losing unrelated functionality. Disconnecting stops authorised future retrieval; imported records can be the subject of a separate deletion request. Third-party services remain subject to their own terms and permissions.",
  },
  {
    title: "6. Google Health API Data",
    content:
      "PeakFlow uses authorised Google Health information for visible health and fitness features, including activity, sleep and recovery monitoring and historical dashboards. Disclosure of specific measurements to an assigned coach requires explicit athlete authorisation.\n\nPeakFlow’s use of information received from the Google Health API complies with the Google Health API Developer and User Data Policy and its Limited Use requirements. This applies to raw and derived information, including aggregated or de-identified data. We do not sell this data, use it for advertising, disclose it to data brokers, use it for credit, lending, insurance or employment screening, or use it for general-purpose AI model training. We restrict human access and third-party transfers to purposes and circumstances permitted by Google’s policy, obtaining the required consent.\n\nThe policy is available at https://developers.google.com/health/policies/health-api-developer-user-data-policy.",
  },
  {
    title: "7. Sharing and Service Providers",
    content:
      "We do not sell personal information. Depending on the service and applicable authorisations, information may be shared with assigned coaches and authorised academy personnel, infrastructure and technology providers, authentication and payment providers where applicable, and authorities where legally required. Our wearable infrastructure includes Open Wearables, Railway hosting and Neon database services. AI processing providers may receive information necessary for a requested feature, but restricted Google Health information is not transferred unless the transfer meets the provider’s rules and applicable consent requirements. We require appropriate confidentiality, purpose limitations and security safeguards. Contact us for details of the service providers handling your information.",
  },
  {
    title: "8. Junior Athletes and Children",
    content:
      "Where PeakFlow services are available to athletes under 18, we require verifiable parental or legal guardian consent as applicable, except where a lawful exemption applies. We do not engage in prohibited tracking, behavioural monitoring or targeted advertising involving children. Features involving monitoring or wearable services are subject to legal and provider eligibility requirements and may be restricted for minors. Parents and guardians may request access, correction, withdrawal of consent or deletion for their child. Consent alone does not authorise processing prohibited by law.",
  },
  {
    title: "9. Data Security",
    content:
      "We maintain reasonable technical and organisational safeguards designed to protect information against unauthorised access, loss, misuse and alteration. Safeguards include appropriate authentication, access restrictions, secure transmission and infrastructure controls. No electronic system guarantees absolute security. We notify affected individuals and authorities of breaches where required by law.",
  },
  {
    title: "10. Storage, Retention and Deletion",
    content:
      "Information is retained only for as long as necessary to provide the disclosed services, maintain authorised historical records or meet legal obligations. Users may request deletion of an account, personal information or imported wearable records by emailing champedge.tech@gmail.com. We will verify the request and discontinue processing and erase data no longer required, including applicable copies held by processors, subject to lawful retention requirements and provider rules. Backup copies are subject to controlled retention and deletion. Data may be processed in India or other locations where authorised providers operate, subject to applicable transfer requirements.",
  },
  {
    title: "11. Your Rights and Choices",
    content:
      "Subject to applicable law, you may request access to information about your data and its processing; correction or completion; deletion; withdrawal of consent; details of data sharing; nomination of another person to exercise applicable rights on death or incapacity; and grievance redressal. You may manage connected services through available account controls or contact our grievance officer. Withdrawal of consent does not invalidate previous lawful processing. We may verify identity before fulfilling requests.",
  },
  {
    title: "12. Cookies and Similar Technologies",
    content:
      "Our website and applications may use cookies and local storage for authentication, security, preferences and service functionality. Where non-essential analytics or similar technologies are used, we provide disclosures and obtain consent as required by law.",
  },
  {
    title: "13. Third-Party Services",
    content:
      "Links and external services may be governed by their own privacy policies. ChampEdge remains responsible for its own processing and obligations relating to authorised service providers.",
  },
  {
    title: "14. Policy Changes",
    content:
      "We may update this Policy to reflect changes in our services or legal obligations. Material changes will be communicated appropriately and fresh consent obtained where required.",
  },
  {
    title: "15. Grievances and Contact",
    content:
      "ChampEdge Technologies Private Limited\nIIT Madras Research Park 1F1A\nKanagam Road, Taramani\nChennai 600113, Tamil Nadu, India\n\nGrievance Officer: Mathew Chacko\nDesignation: Founder & CEO\nEmail: champedge.tech@gmail.com\nPhone: +91 9400882145\nWebsite: https://champedge.ai\nPeakFlow web application: https://app.champedge.ai\n\nFor privacy requests, account deletion or grievances, email the address above. We will respond within applicable statutory timelines, ordinarily within 30 days. You may approach the competent statutory authority in accordance with applicable law.",
  },
];

export default function PrivacyPolicy() {
  return (
    <>
      <Navbar />
      <main className="bg-white">
        <section className="py-14 md:py-20">
          <div className="container mx-auto min-w-0 max-w-full px-4">
            <div className="mx-auto max-w-3xl">
              <p className="type-eyebrow-brand text-orange-600">Legal</p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
                Privacy Policy
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600 md:text-lg">
                This Privacy Policy explains how ChampEdge Technologies Private
                Limited processes information across its website and PeakFlow
                applications.
              </p>
              <p className="mt-3 text-sm text-slate-500">
                Last updated: December 5, 2026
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

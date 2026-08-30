export const business = {
 name: 'Notary Cincy',
 phone: '(513) 437-1915',
 tel: '+15134371915',
 sms: '+15134371915',
 email: 'notarycincy@gmail.com',
 url: 'https://notarycincy.com',
 bookingUrl: 'https://calendly.com/notarycincy/notary-appointment',
 addressLine1: '3808 Paxton Avenue STE 14A',
 city: 'Cincinnati',
 state: 'OH',
 postalCode: '45209',
 addressDisplay: '3808 Paxton Avenue STE 14A, Cincinnati, OH 45209',
 responseTime: 'within 15 minutes',
 googleReviewUrl: 'https://g.page/r/CbH5PGI4zCuUEBI/review',
 googleRating: '4.8',
 googleReviewCount: '21 reviews on Google',
 featuredReview:
 'Punctual and professional! Was able to get a document notarized at last minute for a great price right in my driveway. Highly recommend!',
 googleReviews: [
  {
   text: 'Punctual and professional! Was able to get a document notarized at last minute for a great price right in my driveway. Highly recommend!',
   author: 'Stephanie T.',
  },
  {
   text: 'Prompt, professional, and respectful! Needed a notary now and he came right away. Absolutely would use him again.',
   author: 'Julie W.',
  },
  {
   text: 'Patient, professional, and made a stressful situation so much easier for our family.',
   author: 'Google Reviewer',
  },
  {
   text: 'Great service — he was there in 15 minutes and helped us a lot!',
   author: 'Google Reviewer',
  },
 ],
 notaryPhoto: '/notary-headshot.webp',
};

export const prices = [
 {
 name: 'General Notarization Package',
 price: '$35',
 detail: 'For standard notarizations such as affidavits, acknowledgments, and jurats.',
 },
 {
 name: 'Estate and Legal Package',
 price: '$75',
 detail: 'For wills, powers of attorney, medical directives, and related legal documents.',
 },
 {
 name: 'Loan Signing Package',
 price: '$150',
 detail: 'For refinance, purchase, HELOC, and real estate closing packages.',
 },
 {
 name: 'Notary Protest & Presentment',
 price: '$75',
 detail: 'For notary protest and presentment documentation of eligible negotiable instruments certifying presentment, dishonor, nonacceptance, or nonpayment where applicable. By appointment. Not legal advice.',
 },
];

export interface RelatedLink {
 href: string;
 label: string;
}

export interface FaqItem {
 question: string;
 answer: string;
 link?: RelatedLink;
}

export const faqItems: FaqItem[] = [
 {
 question: 'What ID do you need for a notarization in Ohio?',
 answer:
 'For most Ohio notarizations, each signer should bring a current government-issued photo ID such as a driver license, state ID, passport, or military ID. The name on the ID should reasonably match the document.',
 link: { href: '/blog/what-id-do-you-need-for-a-notarization-in-ohio', label: 'Read the full Ohio notary ID guide' },
 },
 {
 question: 'How much does a mobile notary cost in Cincinnati?',
 answer:
 'Notary Cincy package pricing starts at $35 for general notarization, $75 for estate and legal documents, and $100 for loan signing packages. Final scope is confirmed before the appointment.',
 },
 {
 question: 'Can a notary come to a hospital in Cincinnati?',
 answer:
 'Yes. Notary Cincy provides mobile notary appointments for Cincinnati hospitals when the signer has valid ID, is willing and aware, and the facility allows access.',
 link: { href: '/services/hospital-notary', label: 'Learn about hospital notary visits' },
 },
 {
 question: 'Can a notary visit a nursing home?',
 answer:
 'Yes. Nursing home and assisted living visits can be scheduled when the signer can communicate willingness to sign and has acceptable identification.',
 link: { href: '/services/nursing-home-notary', label: 'See how nursing home appointments work' },
 },
 {
 question: 'Can a notary come after hours?',
 answer:
 'Same-day and after-hours availability may be available by appointment. Call or text (513) 437-1915 for urgent timing.',
 link: { href: '/services/after-hours-notary', label: 'Explore after-hours notary appointments' },
 },
 {
 question: 'What should I bring to a notary appointment?',
 answer:
 'Bring the unsigned document, valid photo ID for each signer, any required witnesses, and facility or parking instructions if the appointment is at a hospital, nursing facility, office, or jail.',
 link: { href: '/blog/what-to-bring-to-your-notary-appointment', label: 'See the full appointment checklist' },
 },
 {
 question: 'Do I need to provide shipping and postage for my documents?',
 answer:
 'Yes. If your documents need to be mailed after notarization, you are responsible for providing your own shipping label and postage. We are happy to walk you through how to get that ready before the appointment. If you prefer not to handle it yourself, we can ship everything for you for an additional $30 fee.',
 link: { href: '/services/shipping-assistance', label: 'Learn about document shipping assistance' },
 },
 {
 question: 'Do you offer notary protest and presentment services in Cincinnati?',
 answer:
 'Yes. Notary Cincy assists with notary protest and presentment documentation for eligible negotiable instruments in Cincinnati and surrounding Ohio communities. This includes documenting presentment, dishonor, nonacceptance, or nonpayment where applicable under Ohio notary and UCC standards. Pricing starts at $75 by appointment. This is a documentation service only Notary Cincy does not provide legal advice. Clients are responsible for confirming with a licensed attorney whether a protest is appropriate for their situation.',
 link: { href: '/notary-protest-presentment-cincinnati', label: 'Read about notary protest & presentment' },
 },
];

export const servicePages = [
 ['mobile-notary-cincinnati-oh', 'Mobile Notary Cincinnati OH', 'Mobile notary appointments at homes, offices, hospitals, nursing facilities, and urgent document situations across Cincinnati.'],
 ['same-day-notary-cincinnati', 'Same-Day Notary Cincinnati', 'Same-day mobile notary appointments for time-sensitive documents throughout Cincinnati and nearby suburbs.'],
 ['hospital-notary-cincinnati', 'Hospital Notary Cincinnati', 'Mobile notary visits for patients and families at Cincinnati hospitals and care facilities.'],
 ['nursing-home-notary-cincinnati', 'Nursing Home Notary Cincinnati', 'Patient mobile notary appointments for nursing homes, assisted living, memory care, and rehab facilities.'],
 ['power-of-attorney-notary-cincinnati', 'Power of Attorney Notary Cincinnati', 'Notarization for powers of attorney, healthcare directives, and estate documents in Cincinnati.'],
 ['loan-signing-agent-cincinnati', 'Loan Signing Agent Cincinnati', 'Certified loan signing support for refinance, purchase, seller, and HELOC closing packages.'],
 ['real-estate-closing-notary-cincinnati', 'Real Estate Closing Notary Cincinnati', 'Mobile notary support for real estate closings, title companies, lenders, and attorneys.'],
 ['apostille-services-cincinnati', 'Apostille Services Cincinnati', 'Guidance and coordination for Ohio apostille and authentication requests for documents used abroad.'],
 ['jail-notary-cincinnati', 'Jail Notary Cincinnati', 'Mobile notary coordination for jail and detention facility signing needs in the Cincinnati area.'],
 ['i9-verification-cincinnati', 'I-9 Verification Cincinnati', 'Authorized representative support for remote employee I-9 verification in Cincinnati.'],
 ['vehicle-title-notary-cincinnati', 'Vehicle Title Notary Cincinnati', 'Mobile notarization for Ohio vehicle titles, buyer/seller signatures, and related forms.'],
 ['affidavit-notary-cincinnati', 'Affidavit Notary Cincinnati', 'Mobile notarization for affidavits, sworn statements, and legal declarations.'],
 ['notary-protest-presentment-cincinnati', 'Notary Protest & Presentment Cincinnati', 'Ohio notary protest and presentment documentation for eligible negotiable instruments, including certifying presentment, dishonor, nonacceptance, or nonpayment where applicable. Available by appointment in Cincinnati and surrounding areas. Notary Cincy is not a law firm and does not provide legal advice.'],
 // Location + service combo pages
 ['mobile-notary-hyde-park-cincinnati', 'Mobile Notary Hyde Park Cincinnati', 'Mobile notary appointments in Hyde Park, Cincinnati for estate documents, loan closings, vehicle titles, and urgent notary needs. We come to your home or office.'],
 ['hospital-notary-uc-medical-center', 'Hospital Notary Near UC Medical Center Cincinnati', 'Mobile notary visits near UC Medical Center and University of Cincinnati Health facilities for patients who need powers of attorney, directives, or estate documents signed bedside.'],
 ['nursing-home-notary-blue-ash-ohio', 'Nursing Home Notary Blue Ash Ohio', 'Mobile notary visits to nursing homes, assisted living, and care facilities in Blue Ash and surrounding northeast Cincinnati communities.'],
 ['power-of-attorney-notary-mason-ohio', 'Power of Attorney Notary Mason Ohio', 'Mobile power of attorney notarization in Mason, Ohio and Warren County. We travel to homes, offices, and care facilities for POA and estate document signings.'],
 ['loan-signing-agent-west-chester-ohio', 'Loan Signing Agent West Chester Ohio', 'Certified loan signing agent serving West Chester, OH and surrounding Butler County communities for refinance, purchase, and HELOC closings.'],
 ['mobile-notary-covington-ky', 'Mobile Notary Covington KY', 'Mobile notary appointments in Covington, Kentucky for estate documents, vehicle titles, legal notarizations, and loan signings. Serving the Northern Kentucky tri-state area.'],
 ['mobile-notary-florence-ky', 'Mobile Notary Florence KY', 'Mobile notary service in Florence, Kentucky and Boone County. We travel to homes, offices, and care facilities for all standard notarization needs.'],
 ['mobile-notary-dayton-ohio', 'Mobile Notary Dayton Ohio', 'Mobile notary appointments throughout the Dayton, Ohio metro for loan signings, estate documents, vehicle titles, and urgent same-day notarization needs.'],
].map(([slug, title, description]) => ({ slug, title, description }));

// SEO <title> overrides for top-level service landing pages.
// Pages without an entry fall back to `${page.title} | Notary Cincy`.
export const servicePageTitles: Record<string, string> = {
 'power-of-attorney-notary-cincinnati':
 'Power Of Attorney Notary Cincinnati | Notarize Important Documents | Notary Cincy',
 'hospital-notary-cincinnati':
 'Hospital Notary Cincinnati | Urgent On-Site Notary Service | Notary Cincy',
 'loan-signing-agent-cincinnati':
 'Loan Signing Agent Cincinnati | Complete Your Signing Smoothly | Notary Cincy',
};

export const locations = [
 'Cincinnati',
 'Hyde Park',
 'Mount Lookout',
 'Oakley',
 'Blue Ash',
 'Mason',
 'West Chester',
 'Fairfield',
 'Norwood',
 'Kenwood',
 'Montgomery',
 'Anderson Township',
 'Loveland',
 'Milford',
 'Madeira',
 'Indian Hill',
 'Covington KY',
 'Newport KY',
 'Florence KY',
 'Dayton OH',
].map((name) => ({
 name,
 slug: name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''),
}));

export const blogPosts = [
 'What ID do you need for a notarization in Ohio?',
 'How much does a mobile notary cost in Cincinnati?',
 'Can a notary come to a hospital in Cincinnati?',
 'How to get a power of attorney notarized for an elderly parent',
 'What documents can a mobile notary notarize?',
 'Mobile notary vs UPS notary: what is the difference?',
 'Can a notary come after hours?',
 'What happens during a loan signing?',
 'How to notarize a vehicle title in Ohio',
 'Apostille services in Cincinnati: what you need to know',
 'Can a notary visit a nursing home?',
 'Jail notary in Cincinnati: how it works',
 'I-9 verification: what employers need to know',
 'What to bring to your notary appointment',
 'Can a notary refuse a document?',
 'Can a notary come to my house in Cincinnati?',
 'How fast can I get a notary in Cincinnati?',
 'Do both people need to be present for a notarization in Ohio?',
 'Can a notary come to UC Medical Center in Cincinnati?',
 'Can a notary come to Christ Hospital in Cincinnati?',
 'Can a notary come to Good Samaritan Hospital in Cincinnati?',
 'Where can I get a power of attorney notarized in Cincinnati?',
].map((title) => ({
 title,
 slug: title
 .toLowerCase()
 .replace(/[^a-z0-9]+/g, '-')
 .replace(/^-|-$/g, ''),
}));

export const blogHowToGuides: Record<string, string[]> = {
 'how-to-get-a-power-of-attorney-notarized-for-an-elderly-parent': [
 'Confirm the signer understands the power of attorney document and is willing to sign.',
 'Make sure the signer has a current government-issued photo ID available.',
 'Check whether the document requires witnesses in addition to notarization.',
 'Schedule the appointment at the home, hospital, nursing facility, or office where the signer is located.',
 'Wait to sign until the notary is present and can complete the notarial certificate.',
 ],
 'how-to-notarize-a-vehicle-title-in-ohio': [
 'Review the Ohio title and identify which signatures need to be notarized.',
 'Have each required signer bring a current government-issued photo ID.',
 'Do not sign the title before meeting with the notary.',
 'Meet with the notary so the signature can be witnessed and the certificate can be completed.',
 'Follow any BMV, lender, buyer, or seller instructions after the notarization is complete.',
 ],
 'apostille-services-in-cincinnati-what-you-need-to-know': [
 'Confirm whether the receiving country requires an apostille or another authentication.',
 'Identify whether the document needs notarization before it can be submitted.',
 'Bring the document, signer ID, and destination-country instructions to the appointment.',
 'Complete any required notarization before submitting the document for apostille processing.',
 'Send the completed document to the correct Ohio or federal office based on the document type.',
 ],
 'jail-notary-in-cincinnati-how-it-works': [
 'Confirm the facility allows notary visits and ask about appointment rules.',
 'Make sure the signer has acceptable identification or facility-approved identity verification.',
 'Share the document type, facility name, and access instructions before the appointment.',
 'Coordinate the visit time with the facility and the signer when required.',
 'The signer should sign only when the notary is present and able to complete the notarization.',
 ],
 'i-9-verification-what-employers-need-to-know': [
 'Confirm the employer allows an authorized representative to complete the I-9 verification.',
 'Have the employee bring the original identity and work authorization documents required by the employer.',
 'Schedule a time for the document review and employer form completion.',
 'Review the documents in person and complete the authorized representative section as instructed.',
 'Return the completed I-9 materials to the employer using the employer’s required process.',
 ],
 'what-to-bring-to-your-notary-appointment': [
 'Bring the unsigned document that needs notarization.',
 'Bring current government-issued photo ID for every signer.',
 'Confirm whether witnesses are required and have them present if needed.',
 'Share parking, facility access, or special appointment details before the notary arrives.',
 'Sign only after the notary confirms the document and signer identity.',
 ],
 'can-a-notary-come-to-my-house-in-cincinnati': [
 'Call or text Notary Cincy at (513) 437-1915 to confirm availability for your address.',
 'Have the unsigned document and valid photo ID for each signer ready at the appointment.',
 'Share any gate codes, parking details, or building access instructions in advance.',
 'Confirm whether witnesses are required and arrange them before the notary arrives.',
 'Sign documents only after the notary is present and has verified signer identity.',
 ],
 'how-fast-can-i-get-a-notary-in-cincinnati': [
 'Call or text (513) 437-1915 as early as possible to check same-day availability.',
 'Have the document printed and unsigned, with photo ID and any witnesses ready.',
 'Confirm your location so travel time can be estimated accurately.',
 'Discuss urgency and timing when calling so the earliest possible window can be offered.',
 'Be ready to sign immediately when the notary arrives to avoid delays.',
 ],
 'can-a-notary-come-to-good-samaritan-hospital-in-cincinnati': [
 'Call or text (513) 437-1915 with the patient\'s room number and document type.',
 'Confirm Good Samaritan Hospital visitor access hours and any unit-specific procedures.',
 'Have the patient\'s government-issued photo ID available or discuss alternatives before booking.',
 'Have the unsigned document ready and do not sign before the notary arrives.',
 'Schedule around the patient\'s clearest and most alert window when possible.',
 ],
 'where-can-i-get-a-power-of-attorney-notarized-in-cincinnati': [
 'Determine where the signer is located: home, hospital, nursing facility, office, or jail.',
 'Call Notary Cincy at (513) 437-1915 to schedule a mobile appointment at that location.',
 'Prepare the unsigned POA document and confirm whether witnesses are also required.',
 'Have a current government-issued photo ID ready for every person signing.',
 'Sign the document only after the notary is present and ready to witness.',
 ],
};

// Internal links from each blog post to the most relevant service pages.
export const blogRelatedLinks: Record<string, RelatedLink[]> = {
 'what-id-do-you-need-for-a-notarization-in-ohio': [
 { href: '/services/general-notarization', label: 'General notarization service' },
 { href: '/services/mobile-notary', label: 'Mobile notary appointments' },
 ],
 'how-much-does-a-mobile-notary-cost-in-cincinnati': [
 { href: '/#pricing', label: 'View notary pricing packages' },
 { href: '/services/mobile-notary', label: 'Mobile notary appointments' },
 ],
 'can-a-notary-come-to-a-hospital-in-cincinnati': [
 { href: '/services/hospital-notary', label: 'Hospital notary visits' },
 { href: '/services/care-facility-notary', label: 'Care facility notary visits' },
 ],
 'how-to-get-a-power-of-attorney-notarized-for-an-elderly-parent': [
 { href: '/services/elderly-parent-poa-notary', label: 'Elderly parent POA notarization' },
 { href: '/services/power-of-attorney-notary', label: 'Power of attorney notary service' },
 { href: '/services/nursing-home-notary', label: 'Nursing home notary visits' },
 ],
 'what-documents-can-a-mobile-notary-notarize': [
 { href: '/services/general-notarization', label: 'General notarization service' },
 { href: '/services/legal-document-notary', label: 'Legal document notarization' },
 ],
 'mobile-notary-vs-ups-notary-what-is-the-difference': [
 { href: '/services/mobile-notary', label: 'Mobile notary appointments' },
 { href: '/services/home-visit-notary', label: 'Home visit notary service' },
 ],
 'can-a-notary-come-after-hours': [
 { href: '/services/after-hours-notary', label: 'After-hours notary appointments' },
 { href: '/services/weekend-notary', label: 'Weekend notary appointments' },
 { href: '/services/emergency-notary', label: 'Emergency notary service' },
 ],
 'what-happens-during-a-loan-signing': [
 { href: '/services/loan-signing', label: 'Loan signing agent service' },
 { href: '/services/refinance-signing', label: 'Refinance signing appointments' },
 ],
 'how-to-notarize-a-vehicle-title-in-ohio': [
 { href: '/services/vehicle-title-notary', label: 'Vehicle title notarization' },
 { href: '/services/bill-of-sale-notary', label: 'Bill of sale notarization' },
 ],
 'apostille-services-in-cincinnati-what-you-need-to-know': [
 { href: '/services/apostille-services', label: 'Apostille services' },
 { href: '/services/document-authentication', label: 'Document authentication help' },
 ],
 'can-a-notary-visit-a-nursing-home': [
 { href: '/services/nursing-home-notary', label: 'Nursing home notary visits' },
 { href: '/services/elderly-parent-poa-notary', label: 'Elderly parent POA notarization' },
 ],
 'jail-notary-in-cincinnati-how-it-works': [
 { href: '/services/jail-notary', label: 'Jail notary coordination' },
 { href: '/services/witness-coordination', label: 'Witness coordination service' },
 ],
 'i-9-verification-what-employers-need-to-know': [
 { href: '/services/i-9-verification', label: 'I-9 verification service' },
 ],
 'what-to-bring-to-your-notary-appointment': [
 { href: '/services/mobile-notary', label: 'Mobile notary appointments' },
 { href: '/services/witness-coordination', label: 'Witness coordination service' },
 ],
 'can-a-notary-refuse-a-document': [
 { href: '/services/general-notarization', label: 'General notarization service' },
 { href: '/services/legal-document-notary', label: 'Legal document notarization' },
 ],
 'can-a-notary-come-to-my-house-in-cincinnati': [
 { href: '/mobile-notary-cincinnati-oh', label: 'Mobile notary Cincinnati' },
 { href: '/same-day-notary-cincinnati', label: 'Same-day notary Cincinnati' },
 { href: '/services/mobile-notary', label: 'Mobile notary service details' },
 { href: '/services/home-visit-notary', label: 'Home visit notary appointments' },
 ],
 'how-fast-can-i-get-a-notary-in-cincinnati': [
 { href: '/same-day-notary-cincinnati', label: 'Same-day notary Cincinnati' },
 { href: '/services/same-day-notary', label: 'Same-day notary service details' },
 { href: '/services/emergency-notary', label: 'Emergency notary service' },
 ],
 'do-both-people-need-to-be-present-for-a-notarization-in-ohio': [
 { href: '/mobile-notary-cincinnati-oh', label: 'Mobile notary Cincinnati' },
 { href: '/services/general-notarization', label: 'General notarization service' },
 { href: '/blog/what-id-do-you-need-for-a-notarization-in-ohio', label: 'Ohio notary ID guide' },
 ],
 'can-a-notary-come-to-uc-medical-center-in-cincinnati': [
 { href: '/hospital-notary-cincinnati', label: 'Hospital notary Cincinnati' },
 { href: '/hospital-notary-uc-medical-center', label: 'UC Medical Center hospital notary' },
 { href: '/services/hospital-notary', label: 'Hospital notary service details' },
 ],
 'can-a-notary-come-to-christ-hospital-in-cincinnati': [
 { href: '/hospital-notary-cincinnati', label: 'Hospital notary Cincinnati' },
 { href: '/services/hospital-notary', label: 'Hospital notary service details' },
 { href: '/power-of-attorney-notary-cincinnati', label: 'Power of attorney notary Cincinnati' },
 ],
 'can-a-notary-come-to-good-samaritan-hospital-in-cincinnati': [
 { href: '/hospital-notary-cincinnati', label: 'Hospital notary Cincinnati' },
 { href: '/power-of-attorney-notary-cincinnati', label: 'Power of attorney notary Cincinnati' },
 { href: '/services/hospital-notary', label: 'Hospital notary service details' },
 ],
 'where-can-i-get-a-power-of-attorney-notarized-in-cincinnati': [
 { href: '/power-of-attorney-notary-cincinnati', label: 'Power of attorney notary Cincinnati' },
 { href: '/services/power-of-attorney-notary', label: 'Power of attorney notary details' },
 { href: '/hospital-notary-cincinnati', label: 'Hospital notary Cincinnati' },
 { href: '/nursing-home-notary-cincinnati', label: 'Nursing home notary Cincinnati' },
 ],
};

// Internal links from each top-level service landing page to deeper
// service detail pages and supporting blog guides.
export const servicePageRelatedLinks: Record<string, RelatedLink[]> = {
 'mobile-notary-cincinnati-oh': [
 { href: '/services/mobile-notary', label: 'Mobile notary service details' },
 { href: '/services/general-notarization', label: 'General notarization service' },
 { href: '/blog/mobile-notary-vs-ups-notary-what-is-the-difference', label: 'Mobile notary vs UPS notary guide' },
 ],
 'same-day-notary-cincinnati': [
 { href: '/services/same-day-notary', label: 'Same-day notary service details' },
 { href: '/services/after-hours-notary', label: 'After-hours notary appointments' },
 { href: '/blog/can-a-notary-come-after-hours', label: 'Can a notary come after hours?' },
 ],
 'hospital-notary-cincinnati': [
 { href: '/services/hospital-notary', label: 'Hospital notary service details' },
 { href: '/services/power-of-attorney-notary', label: 'Power of attorney notarization' },
 { href: '/blog/can-a-notary-come-to-a-hospital-in-cincinnati', label: 'Hospital notary visit guide' },
 ],
 'nursing-home-notary-cincinnati': [
 { href: '/services/nursing-home-notary', label: 'Nursing home notary service details' },
 { href: '/services/elderly-parent-poa-notary', label: 'Elderly parent POA notarization' },
 { href: '/blog/can-a-notary-visit-a-nursing-home', label: 'Nursing home notary visit guide' },
 ],
 'power-of-attorney-notary-cincinnati': [
 { href: '/services/power-of-attorney-notary', label: 'Power of attorney notary details' },
 { href: '/services/medical-directive-notary', label: 'Medical directive notarization' },
 { href: '/blog/how-to-get-a-power-of-attorney-notarized-for-an-elderly-parent', label: 'POA notarization guide for elderly parents' },
 ],
 'loan-signing-agent-cincinnati': [
 { href: '/services/loan-signing', label: 'Loan signing service details' },
 { href: '/services/title-company-signing-agent', label: 'Title company signing agent support' },
 { href: '/blog/what-happens-during-a-loan-signing', label: 'What happens during a loan signing' },
 ],
 'real-estate-closing-notary-cincinnati': [
 { href: '/services/real-estate-closing-notary', label: 'Real estate closing notary details' },
 { href: '/services/purchase-closing-signing', label: 'Purchase closing signings' },
 { href: '/blog/what-happens-during-a-loan-signing', label: 'What happens during a loan signing' },
 ],
 'apostille-services-cincinnati': [
 { href: '/services/apostille-services', label: 'Apostille service details' },
 { href: '/services/document-authentication', label: 'Document authentication help' },
 { href: '/blog/apostille-services-in-cincinnati-what-you-need-to-know', label: 'Cincinnati apostille guide' },
 ],
 'jail-notary-cincinnati': [
 { href: '/services/jail-notary', label: 'Jail notary service details' },
 { href: '/services/witness-coordination', label: 'Witness coordination service' },
 { href: '/blog/jail-notary-in-cincinnati-how-it-works', label: 'How jail notary visits work' },
 ],
 'i9-verification-cincinnati': [
 { href: '/services/i-9-verification', label: 'I-9 verification service details' },
 { href: '/blog/i-9-verification-what-employers-need-to-know', label: 'I-9 verification employer guide' },
 ],
 'vehicle-title-notary-cincinnati': [
 { href: '/services/vehicle-title-notary', label: 'Vehicle title notary details' },
 { href: '/services/bill-of-sale-notary', label: 'Bill of sale notarization' },
 { href: '/blog/how-to-notarize-a-vehicle-title-in-ohio', label: 'Ohio vehicle title notarization guide' },
 ],
 'affidavit-notary-cincinnati': [
 { href: '/services/affidavit-notary', label: 'Affidavit notary service details' },
 { href: '/services/jurat-notary', label: 'Jurat notarization' },
 { href: '/blog/what-documents-can-a-mobile-notary-notarize', label: 'What documents a mobile notary can notarize' },
 ],
 'notary-protest-presentment-cincinnati': [
 { href: '/services/legal-document-notary', label: 'Legal document notarization' },
 { href: '/blog/can-a-notary-refuse-a-document', label: 'Can a notary refuse a document?' },
 ],
 // Location + service combo pages
 'mobile-notary-hyde-park-cincinnati': [
 { href: '/mobile-notary-cincinnati-oh', label: 'Mobile notary Cincinnati' },
 { href: '/same-day-notary-cincinnati', label: 'Same-day notary Cincinnati' },
 { href: '/services/mobile-notary', label: 'Mobile notary service details' },
 ],
 'hospital-notary-uc-medical-center': [
 { href: '/hospital-notary-cincinnati', label: 'Hospital notary Cincinnati' },
 { href: '/power-of-attorney-notary-cincinnati', label: 'Power of attorney notary Cincinnati' },
 { href: '/services/hospital-notary', label: 'Hospital notary service details' },
 ],
 'nursing-home-notary-blue-ash-ohio': [
 { href: '/nursing-home-notary-cincinnati', label: 'Nursing home notary Cincinnati' },
 { href: '/power-of-attorney-notary-cincinnati', label: 'Power of attorney notary Cincinnati' },
 { href: '/services/nursing-home-notary', label: 'Nursing home notary service details' },
 ],
 'power-of-attorney-notary-mason-ohio': [
 { href: '/power-of-attorney-notary-cincinnati', label: 'Power of attorney notary Cincinnati' },
 { href: '/hospital-notary-cincinnati', label: 'Hospital notary Cincinnati' },
 { href: '/services/power-of-attorney-notary', label: 'Power of attorney notary details' },
 ],
 'loan-signing-agent-west-chester-ohio': [
 { href: '/loan-signing-agent-cincinnati', label: 'Loan signing agent Cincinnati' },
 { href: '/services/loan-signing', label: 'Loan signing service details' },
 { href: '/blog/what-happens-during-a-loan-signing', label: 'What happens during a loan signing' },
 ],
 'mobile-notary-covington-ky': [
 { href: '/mobile-notary-cincinnati-oh', label: 'Mobile notary Cincinnati' },
 { href: '/same-day-notary-cincinnati', label: 'Same-day notary Cincinnati' },
 { href: '/services/mobile-notary', label: 'Mobile notary service details' },
 ],
 'mobile-notary-florence-ky': [
 { href: '/mobile-notary-cincinnati-oh', label: 'Mobile notary Cincinnati' },
 { href: '/mobile-notary-covington-ky', label: 'Mobile notary Covington KY' },
 { href: '/services/mobile-notary', label: 'Mobile notary service details' },
 ],
 'mobile-notary-dayton-ohio': [
 { href: '/mobile-notary-cincinnati-oh', label: 'Mobile notary Cincinnati' },
 { href: '/same-day-notary-cincinnati', label: 'Same-day notary Cincinnati' },
 { href: '/services/mobile-notary', label: 'Mobile notary service details' },
 ],
};

export interface LandingPageContent {
 shortAnswer: string;
 whoFor: string[];
 bring: string[];
 faqs: FaqItem[];
 internalLinks: RelatedLink[];
}

export const landingPageContent: Record<string, LandingPageContent> = {
 'mobile-notary-cincinnati-oh': {
  shortAnswer:
   'Notary Cincy is a mobile notary serving Greater Cincinnati, Dayton, and Northern Kentucky. We travel to homes, offices, hospitals, nursing facilities, jails, and loan signings. General notarization packages start at $35.',
  whoFor: [
   'Anyone who cannot travel to a notary office',
   'Families managing urgent estate or legal documents',
   'Homeowners completing loan closings or refinances',
   'Employers verifying I-9 documents for remote employees',
   'People in hospitals, nursing homes, or detention facilities who need on-site signing',
  ],
  bring: [
   'Current government-issued photo ID for every signer',
   'The unsigned document',
   'Any witnesses the document requires',
   'Facility access details if signing at a hospital, nursing home, or jail',
  ],
  faqs: [
   {
    question: 'Do you travel for same-day mobile notary appointments in Cincinnati?',
    answer:
     'Yes, when the schedule allows. Call or text (513) 437-1915 as early as possible. Morning requests have the best odds for same-day service.',
   },
   {
    question: 'How much does a mobile notary cost in Cincinnati?',
    answer:
     'General notarization packages start at $35. Estate and legal packages are $75. Loan signing packages are $150. Final scope is confirmed before the appointment.',
   },
   {
    question: 'Can you notarize multiple documents in one appointment?',
    answer:
     'Yes. Package pricing covers most standard notarization needs. Share the full document list when you call so the appointment is scoped correctly.',
   },
   {
    question: 'Where do you travel for mobile notary appointments?',
    answer:
     'We travel throughout Cincinnati, Dayton, and Northern Kentucky. Travel fees may apply for longer distances. Call or text to confirm coverage for your location.',
   },
  ],
  internalLinks: [
   { href: '/same-day-notary-cincinnati', label: 'Same-day notary Cincinnati' },
   { href: '/hospital-notary-cincinnati', label: 'Hospital notary Cincinnati' },
   { href: '/services/mobile-notary', label: 'Mobile notary service details' },
   { href: '/blog/what-to-bring-to-your-notary-appointment', label: 'What to bring to your appointment' },
  ],
 },
 'same-day-notary-cincinnati': {
  shortAnswer:
   'Notary Cincy accepts same-day notary appointments across Cincinnati, Dayton, and Northern Kentucky when the schedule allows. Call or text (513) 437-1915 as early in the day as possible to secure a window.',
  whoFor: [
   'Anyone facing a document deadline today',
   'People whose loan rate lock is about to expire',
   'Families acting urgently on estate paperwork before surgery or travel',
   'Title companies with a closing that needs a notary today',
   'Anyone who needs documents signed before a court filing deadline',
  ],
  bring: [
   'The unsigned document, printed and complete',
   'Photo ID for each signer',
   'Any required witnesses arranged in advance',
   'Parking and facility access details ready if relevant',
  ],
  faqs: [
   {
    question: 'Is same-day notary service guaranteed in Cincinnati?',
    answer:
     'No. Same-day is offered when the schedule allows. Morning requests have the best odds. Call or text (513) 437-1915 as early as possible to check availability.',
   },
   {
    question: 'What documents can be handled same day?',
    answer:
     'Most standard notarizations can be handled same day, including vehicle titles, affidavits, powers of attorney, and loan documents, when the signer and document are ready.',
   },
   {
    question: 'How much does same-day notary service cost in Cincinnati?',
    answer:
     'General notarization packages start at $35. Estate and legal packages are $75. Loan signing packages are $150. Call to confirm scope and pricing before booking.',
   },
   {
    question: 'Can you do after-hours or evening notary appointments same day?',
    answer:
     'Evening and weekend slots are available on some days when the schedule allows. Call or text immediately as these windows fill quickly.',
   },
  ],
  internalLinks: [
   { href: '/services/same-day-notary', label: 'Same-day notary service details' },
   { href: '/services/emergency-notary', label: 'Emergency notary service' },
   { href: '/services/after-hours-notary', label: 'After-hours notary appointments' },
   { href: '/blog/can-a-notary-come-after-hours', label: 'Can a notary come after hours?' },
  ],
 },
 'hospital-notary-cincinnati': {
  shortAnswer:
   'Notary Cincy provides mobile notary appointments at Cincinnati-area hospitals when the signer has valid photo ID, is awake and aware, and the facility allows access. Call (513) 437-1915 to arrange a bedside visit.',
  whoFor: [
   'Families needing a power of attorney before surgery or during a hospital stay',
   'Patients organizing estate or financial documents during admission',
   'Adult children acting on behalf of hospitalized parents',
   'Attorneys whose client has been admitted mid-matter',
   'Social workers coordinating document needs for patients without family present',
  ],
  bring: [
   "The patient's current government-issued photo ID",
   'The unsigned document',
   'Any witness names and contact details if required',
   'Room number, floor, and visitor access instructions',
  ],
  faqs: [
   {
    question: 'What Cincinnati hospitals does Notary Cincy visit?',
    answer:
     'We visit Cincinnati hospital systems and regional campuses including UC Medical Center, Christ Hospital, Good Samaritan, Bethesda, Mercy Health, Clermont Mercy, and others. Call to confirm your facility.',
   },
   {
    question: 'Can the patient sign if they are on medication?',
    answer:
     "It depends on the medication and whether it affects the patient's awareness. Share this when you call and we will help time the visit around the patient's clearest window.",
   },
   {
    question: 'What documents are most often notarized at Cincinnati hospitals?',
    answer:
     'Powers of attorney, healthcare directives, living wills, insurance authorization forms, and real estate documents that cannot wait for discharge are the most common.',
   },
   {
    question: 'What if the patient does not have a photo ID at the hospital?',
    answer:
     'A valid government-issued photo ID is required for most notarizations. Call before booking and we will help determine if there is a workable option for your situation.',
   },
  ],
  internalLinks: [
   { href: '/nursing-home-notary-cincinnati', label: 'Nursing home notary Cincinnati' },
   { href: '/power-of-attorney-notary-cincinnati', label: 'Power of attorney notary Cincinnati' },
   { href: '/services/hospital-notary', label: 'Hospital notary service details' },
   { href: '/blog/can-a-notary-come-to-a-hospital-in-cincinnati', label: 'Hospital notary visit guide' },
  ],
 },
 'nursing-home-notary-cincinnati': {
  shortAnswer:
   'Notary Cincy visits nursing homes, assisted living facilities, and memory care units across Greater Cincinnati, Dayton, and Northern Kentucky. The resident must have acceptable identification and be willing and aware enough to sign.',
  whoFor: [
   'Families of long-term care residents who need documents signed',
   "Adult children managing a parent's financial or legal affairs",
   'Attorneys with clients in residential care facilities',
   'Social workers and care coordinators arranging document needs',
   'Facility staff who need to direct families to a mobile notary resource',
  ],
  bring: [
   "The resident's government-issued photo ID or the best available identification",
   'The unsigned document',
   'Any witnesses the document requires',
   'Facility name, resident name, and room or unit number',
  ],
  faqs: [
   {
    question: 'Can a notary visit a nursing home in Ohio?',
    answer:
     'Yes. Notary Cincy regularly visits nursing homes and assisted living facilities in the Cincinnati, Dayton, and Northern Kentucky area. The resident must be willing and have acceptable identification.',
   },
   {
    question: 'What if the nursing home resident does not have a photo ID?',
    answer:
     'Some facilities have alternate identity procedures. Call (513) 437-1915 before booking to discuss options based on the specific resident and facility situation.',
   },
   {
    question: 'What documents are most often needed at nursing homes?',
    answer:
     'Powers of attorney, healthcare directives, living wills, and financial authorization documents are the most frequently requested at nursing home visits.',
   },
   {
    question: 'Can a notary visit a memory care unit?',
    answer:
     'Yes, but the signer must be able to demonstrate understanding and willingness to sign. If you have questions about capacity, consulting an attorney before the appointment is advisable.',
   },
  ],
  internalLinks: [
   { href: '/hospital-notary-cincinnati', label: 'Hospital notary Cincinnati' },
   { href: '/power-of-attorney-notary-cincinnati', label: 'Power of attorney notary Cincinnati' },
   { href: '/services/nursing-home-notary', label: 'Nursing home notary service details' },
   { href: '/blog/can-a-notary-visit-a-nursing-home', label: 'Nursing home notary visit guide' },
  ],
 },
 'power-of-attorney-notary-cincinnati': {
  shortAnswer:
   'Notary Cincy notarizes powers of attorney throughout Greater Cincinnati, Dayton, and Northern Kentucky. We travel to homes, hospitals, nursing facilities, and offices. POA notarizations are included in the Estate and Legal Package starting at $75.',
  whoFor: [
   'Adults preparing a financial or healthcare POA for themselves or a family member',
   'Families acting quickly before a planned surgery or hospitalization',
   "Adult children managing an elderly parent's affairs",
   'Attorneys preparing estate documents for clients who cannot travel to an office',
   'Anyone who needs a durable or limited power of attorney notarized on short notice',
  ],
  bring: [
   'Current photo ID for every person signing',
   'The complete, unsigned power of attorney document',
   'Any required witnesses (many Ohio POAs require witnesses in addition to notarization)',
   'Any special instructions from the attorney who drafted the document',
  ],
  faqs: [
   {
    question: 'Does Ohio require witnesses for a power of attorney in addition to notarization?',
    answer:
     'Many Ohio powers of attorney require both notarization and witnesses. Review the document carefully or ask the attorney who prepared it before scheduling the appointment.',
   },
   {
    question: 'Can Notary Cincy come to a hospital for a power of attorney signing?',
    answer:
     "Yes, when the patient has valid ID, is awake and willing to sign, and the facility allows access. Call ahead to plan the timing around the patient's condition.",
   },
   {
    question: 'Do I need to sign the power of attorney before the notary arrives?',
    answer:
     'No. Do not sign until the notary is present and can witness the signature. Signing beforehand may invalidate the notarization.',
   },
   {
    question: 'How much does it cost to notarize a power of attorney in Cincinnati?',
    answer:
     'Powers of attorney are covered under the Estate and Legal Package, starting at $75. Call to confirm scope when multiple documents or signers are involved.',
   },
  ],
  internalLinks: [
   { href: '/hospital-notary-cincinnati', label: 'Hospital notary Cincinnati' },
   { href: '/nursing-home-notary-cincinnati', label: 'Nursing home notary Cincinnati' },
   { href: '/services/power-of-attorney-notary', label: 'Power of attorney notary service details' },
   { href: '/blog/how-to-get-a-power-of-attorney-notarized-for-an-elderly-parent', label: 'POA notarization guide' },
  ],
 },
 'loan-signing-agent-cincinnati': {
  shortAnswer:
   'Notary Cincy is a background-screened, certified loan signing agent serving Cincinnati, Dayton, and Northern Kentucky. We receive packages from title companies, guide borrowers through every page, execute all notarizations correctly, and return documents per closing instructions including same-night scanbacks.',
  whoFor: [
   'Title companies scheduling a borrower-side signing',
   'Lenders coordinating mobile or table-free closings',
   'Borrowers completing refinance, purchase, or HELOC packages at home',
   'Real estate attorneys with mobile signing needs',
   'Sellers signing their side of a closing package',
  ],
  bring: [
   'Government-issued photo ID for every borrower or signer',
   'Co-borrower must also have valid photo ID',
   "Cashier's check or wire confirmation if required by closing instructions",
   'Any documentation the lender or title company specifically requested',
  ],
  faqs: [
   {
    question: 'Are you a certified loan signing agent in Cincinnati?',
    answer:
     'Yes. Notary Cincy is a background-screened, certified loan signing agent trained on full closing packages for title companies and lenders throughout the Cincinnati, Dayton, and Northern Kentucky area.',
   },
   {
    question: 'Do you handle purchase closings and refinance closings?',
    answer:
     'Yes. We handle refinance, purchase, HELOC, and seller-side packages. Call or text with the package type, title company, and closing date to confirm availability.',
   },
   {
    question: 'Can you do same-night scanbacks?',
    answer:
     'Yes. We return documents per closing instructions, including same-night scanbacks of critical pages and overnight shipping when required.',
   },
   {
    question: 'How much does a loan signing agent cost in Cincinnati?',
    answer:
     'Loan signing packages start at $150. Call or email with the closing details to confirm scope and pricing before scheduling.',
   },
  ],
  internalLinks: [
   { href: '/real-estate-closing-notary-cincinnati', label: 'Real estate closing notary Cincinnati' },
   { href: '/services/loan-signing', label: 'Loan signing service details' },
   { href: '/services/title-company-signing-agent', label: 'Title company signing agent support' },
   { href: '/blog/what-happens-during-a-loan-signing', label: 'What happens during a loan signing' },
  ],
 },
 'jail-notary-cincinnati': {
  shortAnswer:
   'Notary Cincy coordinates mobile notary visits at Cincinnati-area jails and detention facilities when the facility permits access, the signer has acceptable identification, and the document can be handled at the facility. Call (513) 437-1915 to discuss the specifics before booking.',
  whoFor: [
   'Family members with a loved one in custody who needs to sign a legal or estate document',
   'Attorneys with incarcerated clients who need notarized signatures',
   'Real estate sellers who need to sign closing documents while detained',
   'People managing estate or financial matters from inside a facility',
   'Anyone who needs to coordinate a notary visit through a detention center',
  ],
  bring: [
   'The unsigned document',
   'Facility name, address, and any intake or scheduling instructions',
   "The signer's identification as accepted by the facility",
   'Any attorney authorization or coordination details required by the facility',
  ],
  faqs: [
   {
    question: 'Which jails and detention facilities does Notary Cincy visit in Cincinnati?',
    answer:
     'We coordinate with Hamilton County facilities and Cincinnati-area detention centers. Call first to discuss the specific facility and access procedures before booking.',
   },
   {
    question: 'Does the jail need to approve the notary visit?',
    answer:
     'Yes. Most facilities require advance coordination and many have appointment procedures for notary visits. Call (513) 437-1915 to begin coordinating.',
   },
   {
    question: 'What documents are commonly notarized at jails?',
    answer:
     'Deeds, powers of attorney, vehicle titles, and real estate closing documents are among the most common documents requested at jail notary visits.',
   },
   {
    question: 'What ID does an incarcerated person use for a notarization?',
    answer:
     'Facilities typically have their own identification procedures. Call before booking to confirm what identification the facility uses and whether it will satisfy the notarization requirement.',
   },
  ],
  internalLinks: [
   { href: '/services/jail-notary', label: 'Jail notary service details' },
   { href: '/power-of-attorney-notary-cincinnati', label: 'Power of attorney notary Cincinnati' },
   { href: '/blog/jail-notary-in-cincinnati-how-it-works', label: 'How jail notary visits work in Cincinnati' },
  ],
 },
 'apostille-services-cincinnati': {
  shortAnswer:
   'Notary Cincy helps Cincinnati-area clients with Ohio apostilles and international document authentication. We handle the notarization step, explain the Ohio Secretary of State process, and can assist with shipping and courier logistics. Requirements vary by document type and destination country.',
  whoFor: [
   'People sending documents abroad for work, school, or legal purposes',
   'Individuals relocating internationally and needing authenticated records',
   'Businesses requiring document legalization for foreign transactions',
   'Ohio residents going through an international adoption process',
   'Anyone who needs an Ohio-issued document accepted in a foreign country',
  ],
  bring: [
   'The original document requiring apostille or authentication',
   'Instructions from the receiving country or institution',
   'Government-issued photo ID for any notarization step',
   'Copies of any prior correspondence with the Secretary of State or foreign agency',
  ],
  faqs: [
   {
    question: 'What is an apostille and when do I need one in Ohio?',
    answer:
     'An apostille is a certification issued by the Ohio Secretary of State that authenticates a document for use in countries that are part of the Hague Apostille Convention. Not all countries accept apostilles.',
   },
   {
    question: 'Can Notary Cincy submit documents to the Ohio Secretary of State?',
    answer:
     'We can assist with coordination and logistics. Requirements vary by document type. Call to discuss your specific document and destination country before beginning the process.',
   },
   {
    question: 'How long does the Ohio apostille process take?',
    answer:
     "Processing time through the Ohio Secretary of State varies. Expedited options may be available. Contact the Ohio Secretary of State's office directly for current timelines.",
   },
   {
    question: 'What documents commonly need apostilles in Ohio?',
    answer:
     'Birth certificates, marriage certificates, diplomas, corporate documents, and legal records are among the documents most frequently apostilled for international use.',
   },
  ],
  internalLinks: [
   { href: '/services/apostille-services', label: 'Apostille service details' },
   { href: '/services/document-authentication', label: 'Document authentication help' },
   { href: '/services/mobile-apostille-courier', label: 'Mobile apostille courier service' },
   { href: '/blog/apostille-services-in-cincinnati-what-you-need-to-know', label: 'Cincinnati apostille guide' },
  ],
 },
 'vehicle-title-notary-cincinnati': {
  shortAnswer:
   'Notary Cincy notarizes Ohio vehicle titles throughout Greater Cincinnati, Dayton, and Northern Kentucky. We travel to the buyer, seller, or both locations. Do not sign the title before the notary arrives.',
  whoFor: [
   'Private vehicle buyers and sellers completing an Ohio title transfer',
   'Dealers needing mobile title notarization for a buyer or seller',
   "Families transferring a vehicle title from a deceased family member's estate",
   'Anyone completing a boat, motorcycle, trailer, or recreational vehicle title transfer',
   'People who cannot travel to a tag agency or BMV',
  ],
  bring: [
   'The unsigned Ohio vehicle title',
   'Government-issued photo ID for each person signing',
   'Odometer disclosure if required by the transaction',
   'Any BMV or lender instructions specific to your transfer',
  ],
  faqs: [
   {
    question: 'Where on an Ohio vehicle title does the notary sign?',
    answer:
     "The notary witnesses the seller's signature and completes the notarial certificate on the title form. Do not sign the title until the notary is present.",
   },
   {
    question: "Can you notarize a vehicle title at the buyer's or seller's home in Cincinnati?",
    answer:
     'Yes. We travel to either or both parties across the Cincinnati metro, Dayton area, and Northern Kentucky. Call or text to arrange the location.',
   },
   {
    question: 'What if a vehicle title transfer involves a deceased owner?',
    answer:
     'Estate title transfers have different requirements depending on how the estate is being administered. Call (513) 437-1915 to discuss the specifics before booking.',
   },
   {
    question: 'How much does it cost to notarize a vehicle title in Cincinnati?',
    answer:
     'Vehicle title notarizations are typically covered under the General Notarization Package starting at $35. Call to confirm scope if your transaction involves multiple documents.',
   },
  ],
  internalLinks: [
   { href: '/services/vehicle-title-notary', label: 'Vehicle title notary service details' },
   { href: '/services/bill-of-sale-notary', label: 'Bill of sale notarization' },
   { href: '/blog/how-to-notarize-a-vehicle-title-in-ohio', label: 'Ohio vehicle title notarization guide' },
  ],
 },
 'i9-verification-cincinnati': {
  shortAnswer:
   'Notary Cincy serves as an authorized representative for employer-designated I-9 verification for remote employees in the Cincinnati, Dayton, and Northern Kentucky area. The employer must authorize this arrangement before the appointment takes place.',
  whoFor: [
   'Employers onboarding remote employees in the Cincinnati metro area',
   'HR departments needing I-9 Section 2 completed by a designated representative',
   'Businesses with distributed teams who cannot bring employees to a central office',
   'Staffing agencies coordinating I-9 verification for placed employees',
   'Companies managing compliance for remote hires across Ohio and Kentucky',
  ],
  bring: [
   'Original identity and work authorization documents from List A or Lists B and C',
   "Employer's written instructions designating Notary Cincy as the authorized representative",
   'The I-9 form with Section 1 already completed by the employee',
   'Any employer-specific process or return instructions for the completed form',
  ],
  faqs: [
   {
    question: 'Does a notary seal get applied to an I-9 form?',
    answer:
     'No. Completing I-9 Section 2 is not a notarial act. No notary seal is applied to the I-9 form unless a separate document specifically requires notarization.',
   },
   {
    question: 'Does Notary Cincy need written authorization from the employer before the appointment?',
    answer:
     'Yes. The employer must designate Notary Cincy as an authorized representative before the appointment. We do not act as an I-9 representative without prior employer authorization.',
   },
   {
    question: 'What documents does the employee need to bring for I-9 verification?',
    answer:
     'The employee must bring original identity and employment authorization documents from List A (one document) or both List B and List C per USCIS Form I-9 instructions.',
   },
   {
    question: 'How much does I-9 authorized representative service cost in Cincinnati?',
    answer:
     'I-9 verification appointments are typically priced as a General Notarization Package starting at $35. Call to confirm scope and pricing, especially for multiple employees.',
   },
  ],
  internalLinks: [
   { href: '/services/i-9-verification', label: 'I-9 verification service details' },
   { href: '/blog/i-9-verification-what-employers-need-to-know', label: 'I-9 verification employer guide' },
   { href: '/mobile-notary-cincinnati-oh', label: 'Mobile notary Cincinnati' },
  ],
 },
 'real-estate-closing-notary-cincinnati': {
  shortAnswer:
   'Notary Cincy provides mobile real estate closing notary support for buyers, sellers, cash deals, and deed packages across Cincinnati, Dayton, and Northern Kentucky. We work directly with title companies and attorneys so closings stay on schedule.',
  whoFor: [
   'Buyers and sellers who need a closing notary outside a title office',
   'Cash buyers completing a deed package without a lender involved',
   'Title companies coordinating a borrower or seller-side signing',
   "Attorneys closing a transaction at a client's home or office",
   'For-sale-by-owner sellers handling their own deed and closing documents',
  ],
  bring: [
   'Government-issued photo ID for every signer',
   'Closing instructions from the title company or attorney, if provided',
   "Cashier's check or wire confirmation if funds are due at closing",
   'Any deed, affidavit, or disclosure forms specific to the transaction',
  ],
  faqs: [
   {
    question: 'Do you handle cash closings without a mortgage lender?',
    answer:
     'Yes. Cash deals and deed-only transactions are common for a closing notary. Call or text with the property address and closing date to confirm availability.',
   },
   {
    question: 'Can you notarize for both the buyer and seller at the same closing?',
    answer:
     'Yes, when both parties are signing at the same location and time. If buyer and seller are signing separately, we can schedule two appointments.',
   },
   {
    question: 'How much does a real estate closing notary cost in Cincinnati?',
    answer:
     'Loan and closing packages start at $150. Deed-only or cash closings without a full lender package may qualify for a lower package call to confirm scope.',
   },
   {
    question: "Will you come to the title company's office or my home?",
    answer:
     "Either. We meet wherever the closing is scheduled a title office, attorney's office, or your home or workplace.",
   },
  ],
  internalLinks: [
   { href: '/services/real-estate-closing-notary', label: 'Real estate closing notary details' },
   { href: '/services/purchase-closing-signing', label: 'Purchase closing signings' },
   { href: '/blog/what-happens-during-a-loan-signing', label: 'What happens during a loan signing' },
  ],
 },
 'affidavit-notary-cincinnati': {
  shortAnswer:
   'Notary Cincy notarizes affidavits, sworn statements, and legal declarations throughout Cincinnati, Dayton, and Northern Kentucky. The affidavit must be signed in front of the notary, who administers the oath and completes the jurat.',
  whoFor: [
   'Anyone filing a small estate, lost title, or identity affidavit',
   'People completing a name-change or address affidavit',
   'Businesses needing a sworn statement for a legal or insurance matter',
   "Attorneys who need a client's affidavit notarized outside the office",
   'Individuals responding to a court or agency request for a sworn statement',
  ],
  bring: [
   'The unsigned affidavit do not sign before the notary arrives',
   'Government-issued photo ID',
   'Any witnesses the specific affidavit requires',
   'Supporting documents referenced in the affidavit, if helpful',
  ],
  faqs: [
   {
    question: 'What is the difference between an affidavit and a jurat?',
    answer:
     'A jurat is the notarial certificate confirming the signer swore or affirmed the statement is true in front of the notary. Most affidavits use a jurat, and the oath is part of the appointment.',
   },
   {
    question: 'Can I sign the affidavit before you arrive?',
    answer:
     "No. The signer must sign in the notary's presence after taking the oath. Bring the document unsigned.",
   },
   {
    question: 'Can you notarize a small estate affidavit in Ohio?',
    answer:
     'Yes. Small estate and lost-title affidavits are common requests. Call or text with the form and county where it will be filed.',
   },
   {
    question: 'How much does it cost to notarize an affidavit in Cincinnati?',
    answer: 'Affidavits are typically covered under the General Notarization Package starting at $35.',
   },
  ],
  internalLinks: [
   { href: '/services/affidavit-notary', label: 'Affidavit notary service details' },
   { href: '/services/jurat-notary', label: 'Jurat notarization' },
   { href: '/blog/what-documents-can-a-mobile-notary-notarize', label: 'What documents a mobile notary can notarize' },
  ],
 },
 'notary-protest-presentment-cincinnati': {
  shortAnswer:
   'Notary Cincy provides notary protest and presentment documentation for eligible negotiable instruments in the Cincinnati area certifying presentment, dishonor, nonacceptance, or nonpayment where applicable. Notary Cincy is not a law firm and does not provide legal advice.',
  whoFor: [
   'Holders of a promissory note, check, or draft that was dishonored',
   'Businesses needing formal proof of presentment for a negotiable instrument',
   'Attorneys requesting a notary protest as part of a collections matter',
   'Anyone instructed by a bank or counsel to obtain a notary protest',
  ],
  bring: [
   'The negotiable instrument involved',
   'Evidence of when and how presentment was attempted',
   'Government-issued photo ID',
   'Any specific wording or format requested by the requesting party',
  ],
  faqs: [
   {
    question: 'What is a notary protest?',
    answer:
     'A notary protest is a formal certification by a notary that a negotiable instrument such as a check or note was presented for payment or acceptance and was dishonored, refused, or unpaid.',
   },
   {
    question: 'When is a notary protest used?',
    answer:
     'It is most often used in commercial and banking contexts as formal proof that presentment was attempted and the instrument was dishonored. Availability depends on the instrument and applicable law.',
   },
   {
    question: 'Can you tell me whether I need a notary protest for my situation?',
    answer:
     'No. Notary Cincy is not a law firm and cannot give legal advice. An attorney can advise on whether a protest applies to your situation.',
   },
   {
    question: 'How much does notary protest and presentment cost in Cincinnati?',
    answer: 'This service is priced at $75. Call to confirm scope and any documentation needed before the appointment.',
   },
  ],
  internalLinks: [
   { href: '/services/legal-document-notary', label: 'Legal document notarization' },
   { href: '/blog/can-a-notary-refuse-a-document', label: 'Can a notary refuse a document?' },
  ],
 },
 'mobile-notary-hyde-park-cincinnati': {
  shortAnswer:
   'Notary Cincy brings mobile notary appointments to Hyde Park, Mount Lookout, Oakley, and the surrounding East Side Cincinnati neighborhoods. We travel to your home or office for estate documents, loan closings, vehicle titles, and urgent notarizations.',
  whoFor: [
   'Hyde Park, Mount Lookout, and Oakley residents who want a notary at home',
   'East Side homeowners closing on a refinance or purchase',
   "Families handling a parent's power of attorney or estate documents nearby",
   'Hyde Park Square businesses needing contracts or corporate documents notarized on-site',
  ],
  bring: [
   'Government-issued photo ID for each signer',
   'The unsigned document',
   'Witnesses if your document requires them',
   'Parking or building entry details for Hyde Park Square or condo buildings',
  ],
  faqs: [
   {
    question: 'Do you come to Hyde Park Square or just private homes?',
    answer: 'Both. We meet at homes, offices, and public meeting spots throughout Hyde Park, Mount Lookout, and Oakley.',
   },
   {
    question: 'How fast can you get to Hyde Park?',
    answer:
     "Hyde Park is close to our Cincinnati base, so when the schedule allows, response is typically quick. Call or text (513) 437-1915 to check today's availability.",
   },
   {
    question: 'Do you handle loan signings for Hyde Park real estate closings?',
    answer: 'Yes. We are a certified signing agent for refinance, purchase, and HELOC packages throughout the East Side.',
   },
   {
    question: 'How much does a mobile notary cost in Hyde Park?',
    answer: 'General notarization packages start at $35. Estate and legal packages are $75, and loan signing packages are $150.',
   },
  ],
  internalLinks: [
   { href: '/mobile-notary-cincinnati-oh', label: 'Mobile notary Cincinnati' },
   { href: '/same-day-notary-cincinnati', label: 'Same-day notary Cincinnati' },
   { href: '/services/mobile-notary', label: 'Mobile notary service details' },
  ],
 },
 'hospital-notary-uc-medical-center': {
  shortAnswer:
   'Notary Cincy provides bedside notary visits near UC Medical Center and University of Cincinnati Health facilities for patients who need powers of attorney, healthcare directives, or estate documents signed during a hospital stay.',
  whoFor: [
   'Families with a loved one admitted at UC Medical Center who need a POA signed quickly',
   'Patients organizing healthcare directives or estate documents during treatment',
   'Adult children acting on behalf of a parent admitted near the medical campus',
   'Attorneys whose client is a patient at UC Medical Center or nearby UC Health facilities',
  ],
  bring: [
   "The patient's government-issued photo ID",
   'The document, complete and unsigned',
   'Witnesses if required hospital staff usually cannot serve',
   'Room number, floor, and visitor instructions for the UC Health campus',
  ],
  faqs: [
   {
    question: 'How fast can you get to UC Medical Center?',
    answer:
     'Urgent hospital requests near the UC Health campus are prioritized when the schedule allows, often same-day. Call (513) 437-1915 with the room number and document.',
   },
   {
    question: 'Do hospital staff need to approve the notary visit?',
    answer: 'Facility visiting rules apply. We confirm access procedures with the family before arriving so the visit goes smoothly.',
   },
   {
    question: 'Can you notarize a power of attorney before surgery at UC Medical Center?',
    answer:
     "Yes, when the patient is awake, aware, and willing to sign. Call ahead so we can time the visit around the patient's clearest window.",
   },
   {
    question: "What if the patient's ID is at home?",
    answer: 'Bring it to the hospital before the appointment. A current driver license, state ID, passport, or military ID works.',
   },
  ],
  internalLinks: [
   { href: '/hospital-notary-cincinnati', label: 'Hospital notary Cincinnati' },
   { href: '/power-of-attorney-notary-cincinnati', label: 'Power of attorney notary Cincinnati' },
   { href: '/services/hospital-notary', label: 'Hospital notary service details' },
  ],
 },
 'nursing-home-notary-blue-ash-ohio': {
  shortAnswer:
   'Notary Cincy visits nursing homes, assisted living communities, and memory care facilities in Blue Ash and the surrounding northeast Cincinnati suburbs for powers of attorney, directives, and estate document signings.',
  whoFor: [
   "Adult children managing a parent's affairs at a Blue Ash-area facility",
   'Residents of Blue Ash, Kenwood, Montgomery, or Sycamore Township senior communities',
   'Elder law attorneys needing signing support near northeast Cincinnati',
   'Facility social workers coordinating notary visits for residents',
  ],
  bring: [
   "The resident's current photo ID",
   'The complete, unsigned document',
   'Two outside witnesses if the document requires them',
   'Facility name and preferred visit time in Blue Ash or the surrounding area',
  ],
  faqs: [
   {
    question: 'Which Blue Ash-area facilities do you visit?',
    answer:
     'We visit skilled nursing, assisted living, and memory care communities throughout Blue Ash, Kenwood, Montgomery, and the surrounding northeast Cincinnati suburbs.',
   },
   {
    question: 'Can a resident with memory loss still sign?',
    answer:
     'It depends on the moment. The resident must understand the document and want to sign at the time of signing. We assess this respectfully during the visit.',
   },
   {
    question: 'Can facility staff witness the document?',
    answer:
     'Most facilities prohibit it. Bring outside witnesses who are not named in the document, or ask about our witness coordination service.',
   },
   {
    question: 'How much does a nursing home notary visit cost near Blue Ash?',
    answer: 'Estate and legal packages start at $75. Call to confirm scope for your specific document.',
   },
  ],
  internalLinks: [
   { href: '/nursing-home-notary-cincinnati', label: 'Nursing home notary Cincinnati' },
   { href: '/power-of-attorney-notary-cincinnati', label: 'Power of attorney notary Cincinnati' },
   { href: '/services/nursing-home-notary', label: 'Nursing home notary service details' },
  ],
 },
 'power-of-attorney-notary-mason-ohio': {
  shortAnswer:
   'Notary Cincy notarizes powers of attorney in Mason, Ohio and throughout Warren County. We travel to homes, offices, and care facilities so the document gets executed correctly without a trip into Cincinnati.',
  whoFor: [
   'Mason and Warren County residents creating or updating a power of attorney',
   'Families with a parent in a Mason-area care facility who needs a POA signed',
   'Business owners in Mason needing a POA for a transaction or absence',
   'Attorneys in the Mason, Deerfield Township, or Warren County area needing mobile signing support',
  ],
  bring: [
   'Government-issued photo ID for the principal and any agent signing',
   'The complete, unsigned power of attorney document',
   'Witnesses if your specific POA form requires them',
   'Any attorney instructions for execution or notarial wording',
  ],
  faqs: [
   {
    question: 'Do you travel to Mason, Ohio for power of attorney signings?',
    answer: 'Yes. We regularly serve Mason, Deerfield Township, and the rest of Warren County for POA and estate document notarizations.',
   },
   {
    question: 'Can you notarize a POA at a Mason-area senior living community?',
    answer: 'Yes. We coordinate with the facility on visiting rules and timing for residents who need a POA executed.',
   },
   {
    question: 'How fast can you get to Mason?',
    answer: "Mason is within regular coverage. Call or text (513) 437-1915 for today's availability.",
   },
   {
    question: 'How much does a power of attorney notarization cost in Mason?',
    answer: 'Estate and legal packages, including powers of attorney, start at $75.',
   },
  ],
  internalLinks: [
   { href: '/power-of-attorney-notary-cincinnati', label: 'Power of attorney notary Cincinnati' },
   { href: '/hospital-notary-cincinnati', label: 'Hospital notary Cincinnati' },
   { href: '/services/power-of-attorney-notary', label: 'Power of attorney notary details' },
  ],
 },
 'loan-signing-agent-west-chester-ohio': {
  shortAnswer:
   "Notary Cincy is a certified loan signing agent serving West Chester, Ohio and Butler County for refinance, purchase, and HELOC closings. We bring the full closing package to the borrower and handle scanbacks on the title company's schedule.",
  whoFor: [
   'West Chester and Butler County borrowers closing a refinance or purchase',
   'Title companies needing a signing agent for a West Chester-area closing',
   'Lenders coordinating mobile closings for Butler County borrowers',
   'Sellers in West Chester signing their side of a closing package',
  ],
  bring: [
   'Government-issued photo ID for every borrower',
   "Co-borrower's valid photo ID if applicable",
   "Cashier's check or wire confirmation if required by closing instructions",
   'Any documentation the lender or title company specifically requested',
  ],
  faqs: [
   {
    question: 'Do you serve West Chester and Butler County for loan signings?',
    answer: 'Yes. We regularly cover West Chester, Liberty Township, and the rest of Butler County for certified loan signing appointments.',
   },
   {
    question: 'Can you do same-night scanbacks for a West Chester closing?',
    answer: 'Yes. We return documents per closing instructions, including same-night scanbacks of critical pages when required.',
   },
   {
    question: 'How far in advance should I schedule a West Chester loan signing?',
    answer: 'As soon as the closing date is set. Call or text with the title company, closing date, and package type to confirm availability.',
   },
   {
    question: 'How much does a loan signing agent cost in West Chester?',
    answer: 'Loan signing packages start at $150. Call with the closing details to confirm scope and pricing.',
   },
  ],
  internalLinks: [
   { href: '/loan-signing-agent-cincinnati', label: 'Loan signing agent Cincinnati' },
   { href: '/services/loan-signing', label: 'Loan signing service details' },
   { href: '/blog/what-happens-during-a-loan-signing', label: 'What happens during a loan signing' },
  ],
 },
 'mobile-notary-covington-ky': {
  shortAnswer:
   'Notary Cincy serves Covington, Kentucky and the river cities for estate documents, vehicle titles, legal notarizations, and loan signings. The notarization follows the rules of the state where the signing takes place, and we confirm the right setup before the appointment.',
  whoFor: [
   'Covington and Newport residents who want a notary at home or the office',
   'Northern Kentucky homeowners closing on a refinance or purchase',
   'Families handling estate or POA documents on the Kentucky side of the river',
   'Covington businesses needing contracts notarized on-site',
  ],
  bring: [
   'Government-issued photo ID for each signer',
   'The unsigned document, complete with all pages',
   'Notes on where the document will be filed or sent',
   'Witnesses if your document requires them',
  ],
  faqs: [
   {
    question: 'Can you notarize Ohio documents while in Covington, Kentucky?',
    answer:
     'Often yes, but the notarization must follow the rules of the state where it is performed. Tell us the document and destination and we will confirm the right approach before booking.',
   },
   {
    question: 'How fast can you get to Covington?',
    answer: 'Covington is minutes from our base, so when the schedule allows, response is typically quick. Call or text (513) 437-1915.',
   },
   {
    question: 'Do you handle loan signings in Covington?',
    answer: 'Yes. We serve as a certified signing agent for refinance, purchase, and HELOC closings throughout Covington and the river cities.',
   },
   {
    question: 'How much does a mobile notary cost in Covington?',
    answer: 'General notarization packages start at $35. Estate and legal packages are $75, and loan signing packages are $150.',
   },
  ],
  internalLinks: [
   { href: '/mobile-notary-cincinnati-oh', label: 'Mobile notary Cincinnati' },
   { href: '/same-day-notary-cincinnati', label: 'Same-day notary Cincinnati' },
   { href: '/services/mobile-notary', label: 'Mobile notary service details' },
  ],
 },
 'mobile-notary-florence-ky': {
  shortAnswer:
   'Notary Cincy provides mobile notary service in Florence, Kentucky and Boone County, including the area around CVG airport. We travel to homes, offices, and care facilities for standard notarizations, estate documents, and loan signings.',
  whoFor: [
   'Florence and Boone County residents who want a notary at home',
   'Travelers near CVG needing an urgent notarization before a flight',
   'Families handling estate or POA documents in the Florence area',
   'Florence businesses needing contracts or corporate documents notarized on-site',
  ],
  bring: [
   'Government-issued photo ID for each signer',
   'The unsigned document, complete with all pages',
   'Notes on where the document will be filed or sent',
   'Witnesses if your document requires them',
  ],
  faqs: [
   {
    question: 'Do you serve the CVG airport area from Florence?',
    answer:
     'Yes. Florence and the hotels around CVG are within regular coverage. See our airport and hotel notary page for traveler-specific details.',
   },
   {
    question: 'Can an Ohio document be notarized in Florence, Kentucky?',
    answer:
     'Often yes, but the notarization must follow the rules of the state where it is performed. Tell us the document and destination and we will confirm the right approach.',
   },
   {
    question: 'How fast can you get to Florence?',
    answer: "Florence is within regular Northern Kentucky coverage. Call or text (513) 437-1915 for today's availability.",
   },
   {
    question: 'How much does a mobile notary cost in Florence, KY?',
    answer: 'General notarization packages start at $35. Estate and legal packages are $75, and loan signing packages are $150.',
   },
  ],
  internalLinks: [
   { href: '/mobile-notary-cincinnati-oh', label: 'Mobile notary Cincinnati' },
   { href: '/mobile-notary-covington-ky', label: 'Mobile notary Covington KY' },
   { href: '/services/mobile-notary', label: 'Mobile notary service details' },
  ],
 },
 'mobile-notary-dayton-ohio': {
  shortAnswer:
   'Notary Cincy provides mobile notary appointments throughout the Dayton, Ohio metro for loan signings, estate documents, vehicle titles, and urgent same-day notarization needs. We travel the I-75 corridor to Kettering, Centerville, Beavercreek, and the surrounding communities.',
  whoFor: [
   'Dayton-area residents who want a notary at home or the office',
   'Kettering, Centerville, and Beavercreek homeowners closing a refinance or purchase',
   'Families handling estate or POA documents in the Dayton metro',
   'Dayton businesses needing contracts notarized on-site',
  ],
  bring: [
   'Government-issued photo ID for each signer',
   'The unsigned document, complete with all pages',
   'Witnesses if your document requires them',
   'Facility access details if signing at a Dayton-area hospital or care facility',
  ],
  faqs: [
   {
    question: 'Do you travel the full Dayton metro or just downtown?',
    answer: 'We cover the full I-75 corridor, including Kettering, Centerville, Beavercreek, and the communities in between, schedule permitting.',
   },
   {
    question: 'How fast can you get to Dayton for an urgent notarization?',
    answer: 'Same-day requests are accommodated when the schedule allows. Call or text (513) 437-1915 as early as possible.',
   },
   {
    question: 'Do you handle loan signings in the Dayton area?',
    answer: 'Yes. We are a certified signing agent for refinance, purchase, and HELOC closings throughout the Dayton metro.',
   },
   {
    question: 'How much does a mobile notary cost in Dayton?',
    answer: 'General notarization packages start at $35. Estate and legal packages are $75, and loan signing packages are $150.',
   },
  ],
  internalLinks: [
   { href: '/mobile-notary-cincinnati-oh', label: 'Mobile notary Cincinnati' },
   { href: '/same-day-notary-cincinnati', label: 'Same-day notary Cincinnati' },
   { href: '/services/mobile-notary', label: 'Mobile notary service details' },
  ],
 },
};

export interface BlogPostContent {
 shortAnswer: string;
 faqs: FaqItem[];
}

export const blogPostContent: Record<string, BlogPostContent> = {
 'what-id-do-you-need-for-a-notarization-in-ohio': {
  shortAnswer:
   'Ohio notary law requires each signer to present a current government-issued photo ID at the time of signing. Acceptable IDs include a driver license, state-issued ID card, U.S. passport, military ID, or tribal ID. Expired IDs are not accepted for most notarizations.',
  faqs: [
   {
    question: 'Does my name on the ID have to exactly match the document?',
    answer:
     'The name on the ID should reasonably match the document. Minor differences such as a missing middle initial may be acceptable, but significant mismatches may require a second form of ID or a corrected document.',
   },
   {
    question: 'Can I use an out-of-state driver license for a notarization in Ohio?',
    answer:
     'Yes. An out-of-state government-issued photo ID is generally acceptable as long as it is current and not expired.',
   },
   {
    question: 'What if a signer does not have a photo ID?',
    answer:
     'Most Ohio notarizations require valid photo ID. Call (513) 437-1915 before booking if a signer does not have current ID so we can assess the situation before scheduling.',
   },
  ],
 },
 'how-much-does-a-mobile-notary-cost-in-cincinnati': {
  shortAnswer:
   'Notary Cincy mobile notary pricing in Cincinnati starts at $35 for general notarizations such as affidavits and acknowledgments. Estate and legal documents including powers of attorney start at $75. Loan signing packages start at $150. Scope and total cost are confirmed before every appointment.',
  faqs: [
   {
    question: 'Is there a travel fee for mobile notary appointments in Cincinnati?',
    answer:
     'Travel fees may apply for appointments outside the immediate Cincinnati area. Call or text with your location and we will confirm the total cost before the appointment.',
   },
   {
    question: 'Do you charge more for same-day or after-hours appointments?',
    answer:
     'Urgency and timing may affect pricing. Call or text to discuss your timing and confirm the total cost before booking.',
   },
   {
    question: 'Can I pay by credit card or Venmo?',
    answer:
     'Payment options are confirmed at booking. Call or text (513) 437-1915 to ask about accepted payment methods for your appointment.',
   },
  ],
 },
 'can-a-notary-come-to-a-hospital-in-cincinnati': {
  shortAnswer:
   'Yes. Notary Cincy provides mobile notary appointments at Cincinnati-area hospitals including UC Medical Center, Christ Hospital, Good Samaritan, Bethesda, and Mercy Health facilities. The patient must have valid ID, be awake and willing to sign, and the facility must allow visitor access.',
  faqs: [
   {
    question: 'Do I need to schedule a hospital notary visit in advance?',
    answer:
     'Yes. Hospital notary visits require coordination with the signer and sometimes with the facility. Call (513) 437-1915 as soon as possible to confirm timing and access.',
   },
   {
    question: 'What if the patient signed the document before the notary arrived?',
    answer:
     'Do not sign until the notary is present to witness the signature. A pre-signed document cannot be notarized in most cases.',
   },
   {
    question: 'Can a notary notarize a document for someone who is sedated?',
    answer:
     'No. The signer must be awake, aware, and willing to sign at the time of notarization. If a patient is sedated, delay the appointment and consult hospital staff about the appropriate timing.',
   },
  ],
 },
 'how-to-get-a-power-of-attorney-notarized-for-an-elderly-parent': {
  shortAnswer:
   'To get a power of attorney notarized for an elderly parent in Ohio, schedule a mobile notary at the parent\'s current location — home, hospital, nursing home, or assisted living. The parent must be present, have valid ID, understand the document, and be willing to sign.',
  faqs: [
   {
    question: "Can my elderly parent's POA be notarized if they are in a hospital or nursing home?",
    answer:
     "Yes. Notary Cincy visits hospitals, nursing homes, and assisted living facilities. Call ahead so the visit can be timed around the parent's clearest moments.",
   },
   {
    question: 'Does an Ohio power of attorney require witnesses as well as notarization?',
    answer:
     'Many Ohio POA documents require both witnesses and notarization. Check the specific document or ask the attorney who drafted it before scheduling.',
   },
   {
    question: 'What if my parent has dementia or memory loss?',
    answer:
     'The signer must demonstrate understanding and willingness to sign at the time of the appointment. If cognitive capacity is a concern, consult an elder law attorney before scheduling.',
   },
  ],
 },
 'what-documents-can-a-mobile-notary-notarize': {
  shortAnswer:
   'A mobile notary can notarize any document that requires a notarial act in Ohio — including affidavits, powers of attorney, vehicle titles, deeds, healthcare directives, acknowledgments, jurats, and loan signing packages. The notary verifies the signer\'s identity and witnesses the signature.',
  faqs: [
   {
    question: 'Can a mobile notary notarize a will in Ohio?',
    answer:
     'Ohio wills have specific execution requirements that may or may not involve a notary. Witnesses are typically required. Have the attorney who drafted the document confirm exactly what is needed before scheduling.',
   },
   {
    question: 'Can a notary notarize a document in a foreign language?',
    answer:
     'A notary can notarize a document in a foreign language as long as the signer understands it and willingly signs. The notary does not need to read the document but must be able to communicate with the signer.',
   },
   {
    question: 'Are there documents a mobile notary cannot notarize?',
    answer:
     'Yes. A notary cannot notarize documents where they have a financial interest, where the signer is not physically present, or where the signer is unwilling. Certain vital records and I-9 completion also fall outside the standard notarial role.',
   },
  ],
 },
 'mobile-notary-vs-ups-notary-what-is-the-difference': {
  shortAnswer:
   'A mobile notary travels to the signer\'s location — home, hospital, office, or nursing home. A UPS Store notary is available only at fixed retail hours at a specific location. Mobile notaries cost more but eliminate travel for the signer and can visit medical facilities, jails, and other locations a UPS Store cannot.',
  faqs: [
   {
    question: 'Is a UPS Store notary legitimate in Ohio?',
    answer:
     'Yes. UPS Store notaries are commissioned Ohio notaries. The difference is convenience and availability, not legal validity.',
   },
   {
    question: 'When should I use a mobile notary instead of going to UPS?',
    answer:
     'Use a mobile notary when the signer cannot travel, the appointment is urgent or after hours, the facility requires on-site service such as a hospital or nursing home, or the document is complex like a loan signing package.',
   },
   {
    question: 'Are mobile notary fees higher than UPS notary fees?',
    answer:
     'Yes. Mobile notaries charge for travel and appointment scope in addition to the notarial act. For complex or urgent situations the additional cost is typically worth the convenience.',
   },
  ],
 },
 'can-a-notary-come-after-hours': {
  shortAnswer:
   'Yes, when the schedule allows. Notary Cincy accepts evening and weekend notary appointments across Cincinnati, Dayton, and Northern Kentucky. Call or text (513) 437-1915 as early as possible — after-hours windows are limited and fill quickly.',
  faqs: [
   {
    question: 'How late can a notary come for an appointment in Cincinnati?',
    answer:
     'Evening availability varies by day. Call or text with the time you need and we will confirm whether a window is open. Do not assume availability without checking.',
   },
   {
    question: 'Are after-hours notary appointments more expensive?',
    answer:
     'Urgency and timing may affect pricing. Call or text to discuss and confirm the total cost before booking.',
   },
   {
    question: 'Can a notary come on weekends in Cincinnati?',
    answer:
     'Yes, weekend appointments are available when the schedule allows. Call or text early Saturday and Sunday as slots are limited.',
   },
  ],
 },
 'what-happens-during-a-loan-signing': {
  shortAnswer:
   'During a loan signing, the signing agent reviews the closing package with the borrowers, guides them through each page requiring a signature or initials, completes all notarizations, and returns the documents to the title company or lender per closing instructions — including same-night scanbacks when required.',
  faqs: [
   {
    question: 'How long does a loan signing appointment take?',
    answer:
     'Most residential loan signings take 60 to 90 minutes. Complex packages or packages with multiple borrowers may take longer.',
   },
   {
    question: 'What ID do borrowers need for a loan signing?',
    answer:
     'Every borrower and co-borrower must bring a current government-issued photo ID. The name on the ID must match the loan documents.',
   },
   {
    question: 'What if a borrower has questions about the loan terms at the signing?',
    answer:
     'The signing agent can explain where to sign and what a document is, but cannot provide legal or financial advice. Borrowers with questions about loan terms should contact their lender or attorney before the signing appointment.',
   },
  ],
 },
 'how-to-notarize-a-vehicle-title-in-ohio': {
  shortAnswer:
   'To notarize an Ohio vehicle title, the seller must bring the unsigned title and a valid photo ID to the notary appointment. The notary witnesses the seller\'s signature in the designated section of the title. Do not sign the title before the notary arrives — a pre-signed title cannot be notarized.',
  faqs: [
   {
    question: 'Where does the notary sign on an Ohio vehicle title?',
    answer:
     "The notary completes the notarial certificate in the seller's section of the Ohio title form, typically on the back. Exact placement varies by title format — let the notary guide placement at the appointment.",
   },
   {
    question: 'Does the buyer need to be present for the title notarization?',
    answer:
     'In most private-party Ohio vehicle sales, only the seller\'s signature requires notarization. The buyer typically does not need to be present for the notarization itself.',
   },
   {
    question: 'Can I get a vehicle title notarized at the buyer\'s or seller\'s home?',
    answer:
     'Yes. Notary Cincy travels to either or both parties for vehicle title notarizations across the Cincinnati, Dayton, and Northern Kentucky area.',
   },
  ],
 },
 'apostille-services-in-cincinnati-what-you-need-to-know': {
  shortAnswer:
   'An Ohio apostille authenticates a document for use in countries that accept the Hague Apostille Convention. The process typically involves notarizing the document first, then submitting it to the Ohio Secretary of State. Notary Cincy handles the notarization step and can explain the full process for your document type and destination country.',
  faqs: [
   {
    question: 'How long does it take to get an Ohio apostille?',
    answer:
     "Processing times through the Ohio Secretary of State vary. Expedited options may be available for an additional fee. Contact the Ohio Secretary of State's office directly for current timelines.",
   },
   {
    question: 'Does every country accept an Ohio apostille?',
    answer:
     'No. Only countries that are members of the Hague Apostille Convention accept apostilles. Non-member countries require a different authentication process through the U.S. Department of State.',
   },
   {
    question: 'What documents most commonly need apostilles in Ohio?',
    answer:
     'Birth certificates, marriage certificates, academic diplomas, corporate filings, and notarized legal documents are among the most frequently apostilled Ohio documents.',
   },
  ],
 },
 'can-a-notary-visit-a-nursing-home': {
  shortAnswer:
   'Yes. Notary Cincy visits nursing homes, assisted living facilities, and memory care units across Cincinnati, Dayton, and Northern Kentucky. The resident must have acceptable identification, be willing to sign, and demonstrate sufficient awareness at the time of the appointment.',
  faqs: [
   {
    question: 'What identification can a nursing home resident use?',
    answer:
     'A current government-issued photo ID is preferred. If the resident does not have one, call before booking to discuss what alternatives may be acceptable for the specific document and situation.',
   },
   {
    question: 'Can a notary witness a document for a memory care patient?',
    answer:
     'Only if the signer can demonstrate understanding and willingness to sign at the time of the appointment. If capacity is uncertain, consult an elder law attorney before scheduling.',
   },
   {
    question: 'Who typically arranges a notary visit at a nursing home?',
    answer:
     'A family member, attorney, or social worker usually arranges the visit. Provide the facility name, resident name, room number, and any access instructions when calling to schedule.',
   },
  ],
 },
 'jail-notary-in-cincinnati-how-it-works': {
  shortAnswer:
   'Jail notary visits in Cincinnati require advance coordination with the facility. Notary Cincy contacts the detention center, confirms access procedures, and schedules the appointment when the facility permits. The signer must have acceptable identification and the document must be appropriate for the signing location.',
  faqs: [
   {
    question: 'Does the Hamilton County jail allow notary visits?',
    answer:
     'Policies vary and can change. Call (513) 437-1915 and we will work with you to contact the facility and confirm current access procedures before scheduling.',
   },
   {
    question: 'What documents are most often notarized at jails in Cincinnati?',
    answer:
     'Deeds, powers of attorney, vehicle titles, and real estate closing documents are among the most frequently requested at jail notary visits.',
   },
   {
    question: 'Does the incarcerated person need a photo ID for the notarization?',
    answer:
     'Facilities typically use their own identity verification procedures for incarcerated individuals. Call before booking to confirm what identification will be used and whether it satisfies the notarization requirement.',
   },
  ],
 },
 'i-9-verification-what-employers-need-to-know': {
  shortAnswer:
   'For remote employees, employers may designate an authorized representative to complete I-9 Section 2 on their behalf. Notary Cincy serves as an authorized representative for employers in the Cincinnati, Dayton, and Northern Kentucky area. Written employer authorization is required before any appointment takes place.',
  faqs: [
   {
    question: 'Does Notary Cincy stamp or notarize the I-9 form?',
    answer:
     'No. Completing I-9 Section 2 as an authorized representative is not a notarial act. No notary stamp is applied to the I-9 form itself.',
   },
   {
    question: 'What does the employee bring to the I-9 appointment?',
    answer:
     'The employee must bring original identity and employment authorization documents from List A, or from both List B and List C, per USCIS Form I-9 instructions.',
   },
   {
    question: 'How does the employer send the I-9 form for the appointment?',
    answer:
     'The employer provides the I-9 form with Section 1 completed by the employee, plus written authorization designating Notary Cincy as the representative. Instructions for returning the completed form are confirmed at booking.',
   },
  ],
 },
 'what-to-bring-to-your-notary-appointment': {
  shortAnswer:
   'Bring the unsigned document, current government-issued photo ID for every signer, any witnesses the document requires, and facility access details for hospital, nursing home, or jail appointments. Do not sign the document before the notary arrives.',
  faqs: [
   {
    question: 'What counts as valid photo ID for a notarization in Ohio?',
    answer:
     'A current driver license, state ID, U.S. passport, military ID, or tribal ID are generally accepted. Expired IDs are not accepted for most notarizations.',
   },
   {
    question: 'Does the document need to be printed before the notary arrives?',
    answer:
     'Yes. The document must be printed and complete before the appointment. The notary does not print documents on-site.',
   },
   {
    question: 'What if I accidentally signed the document before the notary arrived?',
    answer:
     'In most cases a pre-signed document cannot be notarized. Contact the issuing agency or the attorney who prepared the document about re-executing it with the correct signature process.',
   },
  ],
 },
 'can-a-notary-refuse-a-document': {
  shortAnswer:
   'Yes. An Ohio notary must refuse a notarization if the signer cannot be identified, is not physically present, does not appear to understand the document, seems to be signing under duress, or if the document appears fraudulent or incomplete. A notary may also refuse if they have a financial interest in the transaction.',
  faqs: [
   {
    question: "Can a notary refuse to notarize a document they personally disagree with?",
    answer:
     "A notary generally cannot refuse based on the content of the document if all notarial requirements are met. However, a notary may decline for lawful reasons including a personal conflict of interest.",
   },
   {
    question: 'What should I do if a notary refuses my document?',
    answer:
     "Ask the notary for a specific reason. If the issue is document completeness or missing ID, address it first. If the refusal seems improper, contact the Ohio Secretary of State's Notary Division.",
   },
   {
    question: 'Can a notary refuse a document written in a foreign language?',
    answer:
     'A notary can notarize a document in a foreign language as long as they can communicate with the signer. The notary does not need to read or translate the document.',
   },
  ],
 },
 'can-a-notary-come-to-my-house-in-cincinnati': {
  shortAnswer:
   'Yes. Notary Cincy travels to homes throughout the Cincinnati, Dayton, and Northern Kentucky area for all standard notarizations including powers of attorney, vehicle titles, affidavits, and estate documents. Call or text (513) 437-1915 to confirm availability and schedule a home visit.',
  faqs: [
   {
    question: 'How far will a mobile notary travel to my house in Cincinnati?',
    answer:
     'We serve the Greater Cincinnati metro, Dayton area, and Northern Kentucky. Travel fees may apply for longer distances. Call or text with your zip code to confirm coverage and total cost.',
   },
   {
    question: 'Do I need to have everything ready when the notary arrives at my home?',
    answer:
     'Yes. Have the document printed, complete, and unsigned. Have valid photo ID ready for every signer. The notary witnesses your signature — they do not prepare or fill in documents.',
   },
   {
    question: 'Can a notary come to my house same day in Cincinnati?',
    answer:
     'Same-day home visits are available when the schedule allows. Call or text as early in the day as possible to check for an available window.',
   },
  ],
 },
 'how-fast-can-i-get-a-notary-in-cincinnati': {
  shortAnswer:
   'Same-day notary service is available across Cincinnati, Dayton, and Northern Kentucky when the schedule allows. Morning calls have the best odds for same-day appointments. Call or text (513) 437-1915 as early as possible to check availability.',
  faqs: [
   {
    question: 'What is the fastest way to get a notary in Cincinnati?',
    answer:
     'Call or text Notary Cincy at (513) 437-1915 as early as possible. Morning requests have the highest chance of a same-day window. Have the document, ID, and location ready to speed things up.',
   },
   {
    question: 'Can I get a notary within an hour in Cincinnati?',
    answer:
     'Depending on location and schedule, same-hour appointments may be possible. Call immediately with your address and document type to check.',
   },
   {
    question: 'What should I have ready to speed up my notary appointment?',
    answer:
     'Have the document printed and unsigned, photo ID ready for every signer, any required witnesses arranged, and your exact address and access details confirmed before you call.',
   },
  ],
 },
 'do-both-people-need-to-be-present-for-a-notarization-in-ohio': {
  shortAnswer:
   'It depends on the document. In many Ohio notarizations only one party signs before the notary — the seller on a vehicle title, or the grantor on a deed. Powers of attorney require only the principal to sign. Check the document\'s specific requirements or consult the attorney who prepared it.',
  faqs: [
   {
    question: 'Do both buyer and seller need to be present for a vehicle title notarization in Ohio?',
    answer:
     "In a standard Ohio private-party vehicle sale, only the seller's signature requires notarization. The buyer typically does not need to be present for the notarization.",
   },
   {
    question: 'Do both spouses need to sign a power of attorney?',
    answer:
     'A power of attorney is signed only by the person granting the authority. In most cases only the principal signer and any required witnesses need to be present.',
   },
   {
    question: 'Can two people at different locations both sign the same document?',
    answer:
     'Each signer must appear before a notary separately. Notary Cincy can coordinate mobile appointments at different locations on the same day when scheduling allows.',
   },
  ],
 },
 'can-a-notary-come-to-uc-medical-center-in-cincinnati': {
  shortAnswer:
   'Yes. Notary Cincy provides mobile notary appointments at UC Medical Center and University of Cincinnati Health facilities in Cincinnati. The patient must have valid photo ID, be awake and willing to sign, and the facility must allow visitor access at the time of the appointment.',
  faqs: [
   {
    question: 'How do I schedule a notary visit at UC Medical Center in Cincinnati?',
    answer:
     "Call or text (513) 437-1915 with the patient's room number or unit, the document type, and any visitor access instructions. We will coordinate the visit as quickly as scheduling allows.",
   },
   {
    question: 'What documents are most often notarized at UC Medical Center?',
    answer:
     'Powers of attorney, healthcare directives, living wills, and estate or financial documents that cannot wait for discharge are the most common requests at hospital notary visits.',
   },
   {
    question: 'What if the UC Medical Center patient cannot produce a photo ID?',
    answer:
     'A valid ID is required for most notarizations. Call before booking and we will help determine whether there is an acceptable option based on your specific situation.',
   },
  ],
 },
 'can-a-notary-come-to-christ-hospital-in-cincinnati': {
  shortAnswer:
   'Yes. Notary Cincy provides mobile notary appointments at Christ Hospital in Cincinnati. The patient must have valid photo ID, be awake and willing to sign, and the facility must allow visitor access at the time of the appointment. Call (513) 437-1915 to coordinate.',
  faqs: [
   {
    question: 'How do I arrange a notary at Christ Hospital Cincinnati?',
    answer:
     "Call or text (513) 437-1915 with the patient's room number, the document type, and any visitor access instructions. We will confirm timing and coordinate the visit.",
   },
   {
    question: 'Can a notary come to Christ Hospital for a power of attorney signing?',
    answer:
     "Yes. Bedside POA signings at Cincinnati hospitals are among the most common requests. The patient must have valid ID and be able to understand and willingly sign the document.",
   },
   {
    question: 'What if the Christ Hospital patient does not have their photo ID?',
    answer:
     'A valid government-issued photo ID is required for most notarizations. Call before booking and we will help determine your options before the appointment is confirmed.',
   },
  ],
 },
 'can-a-notary-come-to-good-samaritan-hospital-in-cincinnati': {
  shortAnswer:
   'Yes. Notary Cincy provides mobile notary appointments at Good Samaritan Hospital (TriHealth) in Cincinnati. The patient must have valid photo ID, be awake and willing to sign, and the facility must permit visitor access at the time of the appointment. Call (513) 437-1915 to coordinate.',
  faqs: [
   {
    question: 'How do I arrange a notary visit at Good Samaritan Hospital Cincinnati?',
    answer:
     "Call or text (513) 437-1915 with the patient's room number, document type, and any visitor access instructions. We will confirm scheduling as quickly as possible.",
   },
   {
    question: 'What documents are most commonly notarized at Good Samaritan Hospital?',
    answer:
     'Powers of attorney, healthcare directives, living wills, and estate or financial documents that cannot wait for discharge are the most frequently requested.',
   },
   {
    question: 'Can a notary come to Good Samaritan for a power of attorney signing?',
    answer:
     'Yes. Bedside POA signings at Cincinnati hospitals are among our most common appointments. The patient must have valid ID and be able to understand and willingly sign the document.',
   },
  ],
 },
 'where-can-i-get-a-power-of-attorney-notarized-in-cincinnati': {
  shortAnswer:
   'In Cincinnati, a power of attorney can be notarized wherever the signer is located — home, hospital, nursing home, office, or assisted living. Notary Cincy travels to the signer\'s location throughout Greater Cincinnati, Dayton, and Northern Kentucky. Call (513) 437-1915 to schedule.',
  faqs: [
   {
    question: 'Can I get a power of attorney notarized at a hospital in Cincinnati?',
    answer:
     'Yes. Notary Cincy visits Cincinnati-area hospitals when the patient has valid ID, is willing to sign, and the facility allows access.',
   },
   {
    question: 'Do I need witnesses for a power of attorney in Ohio?',
    answer:
     'Many Ohio power of attorney forms require witnesses in addition to notarization. Check the document or consult the attorney who drafted it before scheduling the appointment.',
   },
   {
    question: 'How much does it cost to have a power of attorney notarized in Cincinnati?',
    answer:
     'POA notarizations are covered under the Estate and Legal Package, starting at $75. Call to confirm scope when multiple documents or signers are involved.',
   },
  ],
 },
};

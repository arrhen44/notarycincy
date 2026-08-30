export interface ServiceFaq {
 question: string;
 answer: string;
}

export interface ServiceStep {
 title: string;
 text: string;
}

export type ServiceCategorySlug =
 | 'mobile-notary'
 | 'urgent-after-hours'
 | 'medical-care-facility'
 | 'estate-legal'
 | 'real-estate-loan'
 | 'business-personal'
 | 'apostille-logistics';

export interface ServiceCategory {
 slug: ServiceCategorySlug;
 name: string;
 description: string;
}

export interface ServicePage {
 slug: string;
 name: string;
 category: ServiceCategorySlug;
 seoTitle: string;
 metaDescription: string;
 heroLede: string;
 need: string[];
 steps: ServiceStep[];
 documents: string[];
 meetIntro: string;
 meetPlaces: string[];
 whoFor: string[];
 bring: string[];
 faqs: ServiceFaq[];
 related: string[];
 disclaimers: string[];
}

export const serviceCategories: ServiceCategory[] = [
 {
 slug: 'mobile-notary',
 name: 'Mobile Notary',
 description:
 'We travel to homes, offices, and public locations across Cincinnati, Dayton, and Northern Kentucky.',
 },
 {
 slug: 'urgent-after-hours',
 name: 'Urgent / After-Hours Services',
 description:
 'Same-day, emergency, evening, and weekend appointments when available call or text to check timing.',
 },
 {
 slug: 'medical-care-facility',
 name: 'Medical & Care Facility Notary',
 description:
 'Patient, respectful notary visits at hospitals, nursing homes, care facilities, and detention facilities.',
 },
 {
 slug: 'estate-legal',
 name: 'Estate & Legal Documents',
 description:
 'Notarization for powers of attorney, wills, directives, affidavits, and other legal paperwork.',
 },
 {
 slug: 'real-estate-loan',
 name: 'Real Estate & Loan Signing',
 description:
 'Certified loan signing support for title companies, lenders, attorneys, and borrowers.',
 },
 {
 slug: 'business-personal',
 name: 'Business & Personal Documents',
 description:
 'Vehicle titles, bills of sale, contracts, school forms, and employment verification support.',
 },
 {
 slug: 'apostille-logistics',
 name: 'Apostille & Document Logistics',
 description:
 'Apostille coordination, authentication guidance, witnesses, printing, scanbacks, and shipping help.',
 },
];

export const DISCLAIMERS = {
 legal:
 'Notary Cincy is not a law firm and does not provide legal advice. Please contact an attorney if you need help choosing, drafting, or interpreting legal documents.',
 i9: 'For Form I-9, Notary Cincy may act as an employer-authorized representative when the employer permits it. Completing Section 2 of Form I-9 is not a notarial act, and no notary seal is applied unless a separate document specifically requires notarization.',
 apostille:
 'Apostille and authentication requirements vary by document type, issuing state, and destination country. Always confirm the receiving party’s requirements before submitting documents.',
 facility:
 'Facility appointments depend on facility access rules, valid signer identification, and the signer’s awareness and willingness to sign. Visits are coordinated with the facility where required.',
 availability:
 'Same-day, after-hours, and weekend appointments are offered when available, schedule permitting. Call or text (513) 437-1915 to check current availability.',
};

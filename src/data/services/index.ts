import { apostilleLogisticsServices } from './apostille-logistics';
import { businessPersonalServices } from './business-personal';
import { estatePoaServices } from './estate-poa';
import { legalDocsServices } from './legal-docs';
import { medicalFacilityServices } from './medical-facility';
import { mobileNotaryServices } from './mobile-notary';
import { realEstateLoanServices } from './real-estate-loan';
import { urgentServices } from './urgent';
import type { ServiceCategorySlug, ServicePage } from './types';

export { serviceCategories, DISCLAIMERS } from './types';
export type { ServiceCategory, ServiceCategorySlug, ServicePage } from './types';

export const allServices: ServicePage[] = [
 ...mobileNotaryServices,
 ...urgentServices,
 ...medicalFacilityServices,
 ...estatePoaServices,
 ...legalDocsServices,
 ...realEstateLoanServices,
 ...businessPersonalServices,
 ...apostilleLogisticsServices,
];

export function getServiceBySlug(slug: string): ServicePage | undefined {
 return allServices.find((service) => service.slug === slug);
}

export function getServicesByCategory(category: ServiceCategorySlug): ServicePage[] {
 return allServices.filter((service) => service.category === category);
}

export function getRelatedServices(service: ServicePage): ServicePage[] {
 return service.related
 .map((slug) => getServiceBySlug(slug))
 .filter((related): related is ServicePage => Boolean(related));
}

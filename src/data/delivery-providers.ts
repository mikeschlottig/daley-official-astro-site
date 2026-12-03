/**
 * Canonical Independent Bulk Delivery Policy & Local Hauler Directory
 * for Daley Organics (https://daleyorganics.com).
 *
 * Single source of truth used across /delivery, /delivery/murphy,
 * /delivery/williams, /terms, and /faq.
 */

export interface BulkDeliveryProvider {
  name: string;
  url: string;
  phoneDisplay: string;
  phoneHref: string;
  serviceArea: string;
  location?: string;
  hours?: string;
}

export const DELIVERY_AFFILIATION_NOTICE =
  'Daley Organics is not directly affiliated with delivery drivers or trucking companies. We provide this non-exclusive, non-comprehensive list of independent local businesses who offer bulk delivery services.';

export const ACCEPTED_PAYMENTS = 'major credit cards, cash, and CashApp';

export const DELIVERY_PAYMENT_RULE =
  'Payment is due BEFORE or at the time of pickup. If payment has not been received, we cannot fill up the delivery vehicle. We accept major credit cards, cash, and CashApp.';

export const CUSTOMER_DELIVERY_STEPS = [
  {
    step: 1,
    title: 'Schedule Directly with an Independent Hauler',
    detail:
      'Contact and schedule directly with the truck driver or bulk hauling company of your choice. Confirm that your scheduled yard pickup falls during Daley Organics’ listed hours of operation (Monday–Saturday, 9:00 AM – 5:00 PM; seasonal/off-season by appointment).',
  },
  {
    step: 2,
    title: 'Notify Daley Organics with Full Pickup Details',
    detail:
      'Contact Daley Organics to schedule the yard pickup and provide: (a) the hauling company doing the pickup, (b) Customer Name, (c) Delivery Address, (d) Product(s), and (e) Quantity.',
  },
  {
    step: 3,
    title: 'Complete Payment Before or at Pickup',
    detail:
      'Payment is due BEFORE or at the time of pickup. If payment has not been received, we cannot load or fill up the delivery vehicle. We accept major credit cards, cash, and CashApp.',
  },
] as const;

export const BULK_DELIVERY_PROVIDERS: BulkDeliveryProvider[] = [
  {
    name: 'Brent Ridley Construction',
    url: 'https://brentridleyconstruction.com/rock-soil-hauling/',
    phoneDisplay: '(541) 659-8173',
    phoneHref: 'tel:+15416598173',
    serviceArea: 'Serves Josephine County and nearby areas',
  },
  {
    name: 'Lasater Logistics',
    url: 'https://lasaterlogistics.com/service-area',
    phoneDisplay: '(541) 941-0365',
    phoneHref: 'tel:+15419410365',
    serviceArea: 'Grants Pass & Josephine County service area',
    location: 'Grants Pass, Oregon',
    hours: '8:00 AM – 5:00 PM, Monday through Friday',
  },
  {
    name: 'John Cobbs Trucking',
    url: 'https://johncobbstrucking.com/',
    phoneDisplay: '(541) 226-7859',
    phoneHref: 'tel:+15412267859',
    serviceArea: 'Josephine County & Southern Oregon bulk hauling',
    hours: 'Opens 7:00 AM (call carrier to confirm current schedule)',
  },
];

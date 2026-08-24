/**
 * Service provider matching rules used by the customer booking UI.
 * Kept pure so filters can be unit-tested without React Native.
 */

export interface ServiceProvider {
  id: number;
  name: string;
  image: string;
  rating: number;
  reviewCount: number;
  distance: string;
  distanceValue: number;
  responseTime: string;
  hourlyRate: number;
  specialties: string[];
  isVerified: boolean;
  isAvailable: boolean;
  completedJobs: number;
  availableTimeSlots: string[];
  serviceAreas: string[];
}

export type UrgencyLevel = 'standard' | 'urgent' | 'emergency';

export interface ProviderTimingFilter {
  timeSlot: string;
  urgency: UrgencyLevel;
}

/** Demo / offline provider catalog used by the legacy dashboard wizard. */
export const MOCK_SERVICE_PROVIDERS: ServiceProvider[] = [
  {
    id: 1,
    name: 'John Smith',
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    rating: 4.8,
    reviewCount: 127,
    distance: '0.8 miles',
    distanceValue: 0.8,
    responseTime: '10 mins',
    hourlyRate: 50,
    specialties: ['Plumbing', 'Emergency Repairs'],
    isVerified: true,
    isAvailable: true,
    completedJobs: 234,
    availableTimeSlots: ['8-10', '10-12', '14-16', '16-18', 'now', 'within-2h'],
    serviceAreas: ['Springfield', 'Downtown', 'Westside'],
  },
  {
    id: 2,
    name: 'Sarah Johnson',
    image:
      'https://images.unsplash.com/photo-1494790108755-2616c9564b68?w=150&h=150&fit=crop&crop=face',
    rating: 4.9,
    reviewCount: 89,
    distance: '1.2 miles',
    distanceValue: 1.2,
    responseTime: '15 mins',
    hourlyRate: 55,
    specialties: ['Electrical', 'Smart Home'],
    isVerified: true,
    isAvailable: true,
    completedJobs: 156,
    availableTimeSlots: ['10-12', '12-14', '16-18', '18-20'],
    serviceAreas: ['Springfield', 'Eastside', 'Midtown'],
  },
  {
    id: 3,
    name: 'Mike Davis',
    image:
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    rating: 4.7,
    reviewCount: 203,
    distance: '2.1 miles',
    distanceValue: 2.1,
    responseTime: '25 mins',
    hourlyRate: 45,
    specialties: ['HVAC', 'Maintenance'],
    isVerified: true,
    isAvailable: false,
    completedJobs: 278,
    availableTimeSlots: ['8-10', '14-16'],
    serviceAreas: ['Springfield', 'Northside'],
  },
  {
    id: 4,
    name: 'Lisa Chen',
    image:
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    rating: 4.9,
    reviewCount: 145,
    distance: '1.5 miles',
    distanceValue: 1.5,
    responseTime: '12 mins',
    hourlyRate: 60,
    specialties: ['Plumbing', 'Bathroom Renovation'],
    isVerified: true,
    isAvailable: true,
    completedJobs: 189,
    availableTimeSlots: ['8-10', '12-14', '16-18', 'within-4h'],
    serviceAreas: ['Springfield', 'Downtown', 'Southside'],
  },
];

export const isUrgencyCompatible = (
  provider: ServiceProvider,
  urgency: UrgencyLevel,
): boolean => {
  if (urgency === 'emergency') {
    return provider.availableTimeSlots.some(
      slot => slot.includes('now') || slot.includes('within'),
    );
  }
  if (urgency === 'urgent') {
    return provider.availableTimeSlots.some(
      slot => slot.includes('within') || provider.isAvailable,
    );
  }
  return true;
};

export const filterProvidersByTiming = (
  providers: ServiceProvider[],
  timing: ProviderTimingFilter,
  maxDistanceMiles = 5,
): ServiceProvider[] =>
  providers.filter(provider => {
    const isTimeSlotAvailable = provider.availableTimeSlots.includes(
      timing.timeSlot,
    );
    const urgencyOk = isUrgencyCompatible(provider, timing.urgency);
    const isWithinRange = provider.distanceValue <= maxDistanceMiles;
    return isTimeSlotAvailable && urgencyOk && isWithinRange;
  });

export const partitionProvidersByAvailability = (
  providers: ServiceProvider[],
): { available: ServiceProvider[]; unavailable: ServiceProvider[] } => ({
  available: providers.filter(p => p.isAvailable),
  unavailable: providers.filter(p => !p.isAvailable),
});

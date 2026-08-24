import {
  MOCK_SERVICE_PROVIDERS,
  filterProvidersByTiming,
  isUrgencyCompatible,
  partitionProvidersByAvailability,
} from '@/domain/serviceProviders';

describe('serviceProviders domain', () => {
  it('exposes a non-empty mock catalog', () => {
    expect(MOCK_SERVICE_PROVIDERS.length).toBeGreaterThan(0);
  });

  it('matches providers that offer the requested time slot within range', () => {
    const matched = filterProvidersByTiming(MOCK_SERVICE_PROVIDERS, {
      timeSlot: '8-10',
      urgency: 'standard',
    });
    expect(matched.every(p => p.availableTimeSlots.includes('8-10'))).toBe(
      true,
    );
    expect(matched.every(p => p.distanceValue <= 5)).toBe(true);
  });

  it('requires emergency-capable slots for emergency urgency', () => {
    expect(
      isUrgencyCompatible(MOCK_SERVICE_PROVIDERS[0], 'emergency'),
    ).toBe(true);
    expect(
      isUrgencyCompatible(MOCK_SERVICE_PROVIDERS[1], 'emergency'),
    ).toBe(false);
  });

  it('partitions available vs unavailable providers', () => {
    const { available, unavailable } = partitionProvidersByAvailability(
      MOCK_SERVICE_PROVIDERS,
    );
    expect(available.every(p => p.isAvailable)).toBe(true);
    expect(unavailable.every(p => !p.isAvailable)).toBe(true);
    expect(available.length + unavailable.length).toBe(
      MOCK_SERVICE_PROVIDERS.length,
    );
  });
});

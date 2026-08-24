import {
  buildAddressPayload,
  buildFullAddressLabel,
  normalizeAddressList,
} from '@/hooks/addressHelpers';

describe('addressHelpers (useManageAddress CRUD support)', () => {
  it('normalizes array and nested data responses', () => {
    expect(normalizeAddressList([{ id: 1 }])).toEqual([{ id: 1 }]);
    expect(normalizeAddressList({ data: [{ id: 2 }] })).toEqual([{ id: 2 }]);
    expect(normalizeAddressList(null)).toEqual([]);
    expect(normalizeAddressList({ data: 'x' })).toEqual([]);
  });

  it('builds API payloads for create/update', () => {
    expect(
      buildAddressPayload({
        address1: '1 Main',
        address2: 'Apt 2',
        postalCode: '10001',
        type: 'home',
        lat: 1.2,
        long: 3.4,
      }),
    ).toEqual({
      address: '1 Main',
      address2: 'Apt 2',
      postal_code: '10001',
      address_type: 'home',
      lat: 1.2,
      long: 3.4,
    });
  });

  it('builds a display label from address parts', () => {
    expect(
      buildFullAddressLabel({
        address1: '1 Main',
        postalCode: '10001',
        type: 'home',
      }),
    ).toBe('1 Main, 10001, home');
  });
});

import Address from '@/types/addresses';

/** Normalize address list API shapes into a flat Address[]. */
export const normalizeAddressList = (response: any): Address[] => {
  if (response && Array.isArray(response)) {
    return response;
  }
  if (response?.data && Array.isArray(response.data)) {
    return response.data;
  }
  return [];
};

export const buildAddressPayload = (values: {
  address1: string;
  address2?: string;
  postalCode?: string;
  type?: string;
  lat?: number;
  long?: number;
}) => ({
  address: values.address1,
  address2: values.address2,
  postal_code: values.postalCode,
  address_type: values.type,
  lat: values.lat,
  long: values.long,
});

export const buildFullAddressLabel = (values: {
  address1?: string;
  address2?: string;
  postalCode?: string;
  type?: string;
  lat?: number | string;
  long?: number | string;
}): string =>
  [
    values.address1,
    values.address2,
    values.postalCode,
    values.type,
    values.lat,
    values.long,
  ]
    .filter(Boolean)
    .join(', ');

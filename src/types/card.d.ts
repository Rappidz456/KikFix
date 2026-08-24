export type Card = {
  id: string;
  name: string;
  number: string;
  expiration: string;
  cvv: string;
  image: string;
  last4?: string
  expiry_date?: string | number
};

export type CardArray = {
  card: Card[]
}
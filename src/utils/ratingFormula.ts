const average_rating = (bookings: any[]) => {
  const ratings = bookings
    .map((item: any) => item.booking_rating?.rating) // ✅ safely access rating
    .filter(
      (rating: number | null | undefined) =>
        rating !== null && rating !== undefined,
    );

  if (ratings.length === 0) return 0;

  const sum = ratings.reduce((a, b) => a + b, 0);
  return Number((sum / ratings.length).toFixed(1));
};

export default average_rating;

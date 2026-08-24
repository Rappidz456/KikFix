const getColorForPercentage = (percentage: number) => {
  if (percentage <= 10) return '#E8F8E5';
  if (percentage <= 20) return '#D2F1CE';
  if (percentage <= 30) return '#B9E8B4';
  if (percentage <= 40) return '#A2DE9A';
  if (percentage <= 50) return '#89D57F';
  if (percentage <= 60) return '#70CB65';
  if (percentage <= 70) return '#57C24B';
  if (percentage <= 80) return '#3EAA35';
  if (percentage <= 90) return '#2E8B45';
  return '#1F6A32';
};

export default getColorForPercentage;
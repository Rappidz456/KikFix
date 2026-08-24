import { SelectItem } from "../types/drop";

const Sorting = [
  {
    label: 'Distance',
    value: 'distance',
  },
  {
    label: 'Rating',
    value: 'rating',
  },
  {
    label: 'Price',
    value: 'price',
  },
  {
    label: 'Response Time',
    value: 'response_time',
  },
] satisfies SelectItem[];


export default Sorting;
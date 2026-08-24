export type Category = {
  id: string | number;
  name: string;
  services: string;
  category_image: string;
  subcategory_count: string;
};

export type Props = {
  categories: Category[];
  onNext: (category: any) => void;
  onLoadMore?: () => void;
  isLoadingMore?: boolean;
  isHomeScreen?: boolean;
  isStyle?: boolean;
  customStyle?: ViewStyle;
};
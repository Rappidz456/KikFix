export interface StatsItem {
  id: string;
  title: string;
  value: string | number;
  subtext: string;
  icon: React.ComponentType<any>;
}

export interface StatsCardProps {
  item: StatsItem;
}


export interface StatsGridProps {
  stats: any[];
}

export interface StatItem {
  id: string;
  value: string | number;
  label: string;
  icon?: LucideIcon;
  iconColor?: string;
  textColor?: string;
  backgroundColor?: string;
  borderColor?: string;
}

export interface StatsCardRowProps {
  data: StatItem[];
  containerStyle?: ViewStyle;
  cardStyle?: ViewStyle;
  labelStyle?: TextStyle;
  valueStyle?: TextStyle;
}
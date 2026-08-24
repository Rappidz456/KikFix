export interface ServiceCardProps {
  item: any;
  serviceStatuses?: Record<string, string>;
  unread_Messages: any;
  handleBuyMoreTime: (item: any) => void
}

export interface ServiceItemProps {
  item: any;
  onTrackPress: () => void;
  serviceStatuses?: Record<string, string>;

}
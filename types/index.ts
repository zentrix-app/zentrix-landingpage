export interface Social {
  Icon: React.ComponentType<{ className?: string }>;
  labelKey: string;
  href: string;
}

export interface MapDot {
  start: { lat: number; lng: number };
  end: { lat: number; lng: number };
}

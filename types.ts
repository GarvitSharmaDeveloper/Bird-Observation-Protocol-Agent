
export interface Protocol {
  protocol_id: string;
  description: string;
  time_duration_min: string;
  distance_m: string;
  category: string;
}

export interface ProtocolDb {
  [key: string]: {
    ob1: Protocol;
  };
}


import { ProtocolDb } from './types.ts';

export const protocols: ProtocolDb = {
  "0_to_9m25_50_75_100M+Fly": {
    "ob1": {
      "protocol_id": "0_to_9m25_50_75_100M+Fly",
      "description": "0,1,2,...,9min w/ 25,50,75,100,>100m & Flyover",
      "time_duration_min": "0,1,2,...,9min",
      "distance_m": "25,50,75,100,>100m",
      "category": "Flyover"
    }
  },
  "0_to_9m25_50M+Fly": {
    "ob1": {
      "protocol_id": "0_to_9m25_50M+Fly",
      "description": "0,1,2,...,9min w/ 25,50,>50m & Flyover",
      "time_duration_min": "0,1,2,...,9min",
      "distance_m": "25,50,>50m",
      "category": "Flyover"
    }
  },
  "0_to_9m10_25_50M+Fly": {
    "ob1": {
      "protocol_id": "0_to_9m10_25_50M+Fly",
      "description": "0,1,2,...,9min w/ 10,25,50,>50m & Flyover",
      "time_duration_min": "0,1,2,...,9min",
      "distance_m": "10,25,50,>50m",
      "category": "Flyover"
    }
  },
  "0-3_4_to_10min100M_Dt_Sx": {
    "ob1": {
      "protocol_id": "0-3_4_to_10min100M_Dt_Sx",
      "description": "0-3,4,5,6,7,8,9,10min w/ 100m (also det type & sex)",
      "time_duration_min": "0-3,4,5,6,7,8,9,10min",
      "distance_m": "100m",
      "category": "Dt_Sx"
    }
  }
};

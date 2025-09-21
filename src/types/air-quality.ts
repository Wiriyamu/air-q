export interface AirQualityMeasurement {
  parameter: string;
  value: number;
  unit: string;
  lastUpdated: string;
  averagingPeriod?: {
    unit: string;
    value: number;
  };
}

export interface AirQualityLocation {
  id: number;
  name: string;
  entity: string;
  country: string;
  sources: string[];
  isMobile: boolean;
  isAnalysis: boolean;
  parameters: string[];
  sensorType: string;
  coordinates: {
    latitude: number;
    longitude: number;
  };
  lastUpdated: string;
  firstUpdated: string;
  measurements: AirQualityMeasurement[];
  
}

export interface AirQualityData {
  results: AirQualityLocation[];
  meta: {
    name: string;
    license: string;
    website: string;
    page: number;
    limit: number;
    found: number;
  };
}

export type AirQualityLevel = 
  | 'good' 
  | 'moderate' 
  | 'unhealthy-sensitive' 
  | 'unhealthy' 
  | 'very-unhealthy' 
  | 'hazardous';

export interface AirQualityStandard {
  parameter: string;
  levels: {
    level: AirQualityLevel;
    min: number;
    max: number;
    description: string;
    healthAdvice: string;
  }[];
}
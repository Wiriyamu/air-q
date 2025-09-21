 // I am replacing the axios calls with a mock implementation for getLocationsByCountry and getMeasurements
 // I will keep the class structure and typing for compatibility
import { AirQualityData } from '@/types/air-quality';

const mockData: AirQualityData = {
  meta: {
    name: 'openaq-api',
    license: 'US Public Domain',
    website: '/',
    page: 1,
    limit: 100,
    found: 1
  },
  results:[
    {
      "id": 1001,
      "name": "São Paulo",
      "entity": "Brazilian Environmental Agency",
      "country": "BR",
      "sources": ["CETESB"],
      "isMobile": false,
      "isAnalysis": true,
      "parameters": ["pm25", "pm10", "o3", "no2", "so2"],
      "sensorType": "Government Monitor",
      "coordinates": { "latitude": -23.5505, "longitude": -46.6333 },
      "lastUpdated": "2025-09-18T12:00:00Z",
      "firstUpdated": "2019-01-15T10:00:00Z",
      "measurements": [
        { "parameter": "pm25", "value": 38, "unit": "µg/m³", "lastUpdated": "2025-09-18T12:00:00Z" },
        { "parameter": "pm10", "value": 92, "unit": "µg/m³", "lastUpdated": "2025-09-18T12:00:00Z" },
        { "parameter": "o3", "value": 35, "unit": "ppb", "lastUpdated": "2025-09-18T12:00:00Z" },
        { "parameter": "no2", "value": 70, "unit": "µg/m³", "lastUpdated": "2025-09-18T12:00:00Z" },
        { "parameter": "so2", "value": 6, "unit": "ppb", "lastUpdated": "2025-09-18T12:00:00Z" }
      ]
    },
    {
      "id": 1002,
      "name": "Rio de Janeiro",
      "entity": "Brazilian Environmental Agency",
      "country": "BR",
      "sources": ["INEA"],
      "isMobile": false,
      "isAnalysis": true,
      "parameters": ["pm25", "pm10", "o3", "no2"],
      "sensorType": "Government Monitor",
      "coordinates": { "latitude": -22.9068, "longitude": -43.1729 },
      "lastUpdated": "2025-09-18T12:00:00Z",
      "firstUpdated": "2018-06-20T09:00:00Z",
      "measurements": [
        { "parameter": "pm25", "value": 34, "unit": "µg/m³", "lastUpdated": "2025-09-18T12:00:00Z" },
        { "parameter": "pm10", "value": 85, "unit": "µg/m³", "lastUpdated": "2025-09-18T12:00:00Z" },
        { "parameter": "o3", "value": 28, "unit": "ppb", "lastUpdated": "2025-09-18T12:00:00Z" },
        { "parameter": "no2", "value": 65, "unit": "µg/m³", "lastUpdated": "2025-09-18T12:00:00Z" }
      ]
    },
    {
      "id": 1003,
      "name": "Brasília",
      "entity": "Brazilian Environmental Agency",
      "country": "BR",
      "sources": ["IBRAM"],
      "isMobile": false,
      "isAnalysis": true,
      "parameters": ["pm25", "o3"],
      "sensorType": "Government Monitor",
      "coordinates": { "latitude": -15.8267, "longitude": -47.9218 },
      "lastUpdated": "2025-09-18T12:00:00Z",
      "firstUpdated": "2020-02-11T08:00:00Z",
      "measurements": [
        { "parameter": "pm25", "value": 12, "unit": "µg/m³", "lastUpdated": "2025-09-18T12:00:00Z" },
        { "parameter": "o3", "value": 22, "unit": "ppb", "lastUpdated": "2025-09-18T12:00:00Z" }
      ]
    },
    {
      "id": 1004,
      "name": "Salvador",
      "entity": "Brazilian Environmental Agency",
      "country": "BR",
      "sources": ["SEMA"],
      "isMobile": false,
      "isAnalysis": true,
      "parameters": ["pm25", "pm10", "o3"],
      "sensorType": "Government Monitor",
      "coordinates": { "latitude": -12.9777, "longitude": -38.5016 },
      "lastUpdated": "2025-09-18T12:00:00Z",
      "firstUpdated": "2017-09-13T07:00:00Z",
      "measurements": [
        { "parameter": "pm25", "value": 22, "unit": "µg/m³", "lastUpdated": "2025-09-18T12:00:00Z" },
        { "parameter": "pm10", "value": 60, "unit": "µg/m³", "lastUpdated": "2025-09-18T12:00:00Z" },
        { "parameter": "o3", "value": 24, "unit": "ppb", "lastUpdated": "2025-09-18T12:00:00Z" }
      ]
    },
    {
      "id": 1005,
      "name": "Fortaleza",
      "entity": "Brazilian Environmental Agency",
      "country": "BR",
      "sources": ["SEMACE"],
      "isMobile": false,
      "isAnalysis": true,
      "parameters": ["pm25", "o3"],
      "sensorType": "Government Monitor",
      "coordinates": { "latitude": -3.7319, "longitude": -38.5267 },
      "lastUpdated": "2025-09-18T12:00:00Z",
      "firstUpdated": "2016-11-22T06:00:00Z",
      "measurements": [
        { "parameter": "pm25", "value": 20, "unit": "µg/m³", "lastUpdated": "2025-09-18T12:00:00Z" },
        { "parameter": "o3", "value": 20, "unit": "ppb", "lastUpdated": "2025-09-18T12:00:00Z" }
      ]
    },
    {
      "id": 1006,
      "name": "Belo Horizonte",
      "entity": "Brazilian Environmental Agency",
      "country": "BR",
      "sources": ["FEAM"],
      "isMobile": false,
      "isAnalysis": true,
      "parameters": ["pm25", "pm10", "so2", "no2"],
      "sensorType": "Government Monitor",
      "coordinates": { "latitude": -19.9167, "longitude": -43.9345 },
      "lastUpdated": "2025-09-18T12:00:00Z",
      "firstUpdated": "2018-04-05T08:00:00Z",
      "measurements": [
        { "parameter": "pm25", "value": 36, "unit": "µg/m³", "lastUpdated": "2025-09-18T12:00:00Z" },
        { "parameter": "pm10", "value": 95, "unit": "µg/m³", "lastUpdated": "2025-09-18T12:00:00Z" },
        { "parameter": "no2", "value": 60, "unit": "µg/m³", "lastUpdated": "2025-09-18T12:00:00Z" },
        { "parameter": "so2", "value": 8, "unit": "ppb", "lastUpdated": "2025-09-18T12:00:00Z" }
      ]
    },
    {
      "id": 1007,
      "name": "Manaus",
      "entity": "Brazilian Environmental Agency",
      "country": "BR",
      "sources": ["IPAAM"],
      "isMobile": false,
      "isAnalysis": true,
      "parameters": ["pm25", "pm10"],
      "sensorType": "Government Monitor",
      "coordinates": { "latitude": -3.119, "longitude": -60.0217 },
      "lastUpdated": "2025-09-18T12:00:00Z",
      "firstUpdated": "2019-08-19T10:00:00Z",
      "measurements": [
        { "parameter": "pm25", "value": 42, "unit": "µg/m³", "lastUpdated": "2025-09-18T12:00:00Z" },
        { "parameter": "pm10", "value": 120, "unit": "µg/m³", "lastUpdated": "2025-09-18T12:00:00Z" }
      ]
    },
    {
      "id": 1008,
      "name": "Curitiba",
      "entity": "Brazilian Environmental Agency",
      "country": "BR",
      "sources": ["IAT"],
      "isMobile": false,
      "isAnalysis": true,
      "parameters": ["pm25", "o3", "no2"],
      "sensorType": "Government Monitor",
      "coordinates": { "latitude": -25.4284, "longitude": -49.2733 },
      "lastUpdated": "2025-09-18T12:00:00Z",
      "firstUpdated": "2018-03-12T09:00:00Z",
      "measurements": [
        { "parameter": "pm25", "value": 11, "unit": "µg/m³", "lastUpdated": "2025-09-18T12:00:00Z" },
        { "parameter": "o3", "value": 18, "unit": "ppb", "lastUpdated": "2025-09-18T12:00:00Z" },
        { "parameter": "no2", "value": 25, "unit": "µg/m³", "lastUpdated": "2025-09-18T12:00:00Z" }
      ]
    },
    {
      "id": 1009,
      "name": "Recife",
      "entity": "Brazilian Environmental Agency",
      "country": "BR",
      "sources": ["CPRH"],
      "isMobile": false,
      "isAnalysis": true,
      "parameters": ["pm25", "pm10"],
      "sensorType": "Government Monitor",
      "coordinates": { "latitude": -8.0476, "longitude": -34.877 },
      "lastUpdated": "2025-09-18T12:00:00Z",
      "firstUpdated": "2017-05-10T07:00:00Z",
      "measurements": [
        { "parameter": "pm25", "value": 21, "unit": "µg/m³", "lastUpdated": "2025-09-18T12:00:00Z" },
        { "parameter": "pm10", "value": 70, "unit": "µg/m³", "lastUpdated": "2025-09-18T12:00:00Z" }
      ]
    },
    {
      "id": 1010,
      "name": "Porto Alegre",
      "entity": "Brazilian Environmental Agency",
      "country": "BR",
      "sources": ["FEPAM"],
      "isMobile": false,
      "isAnalysis": true,
      "parameters": ["pm25", "pm10", "no2"],
      "sensorType": "Government Monitor",
      "coordinates": { "latitude": -30.0346, "longitude": -51.2177 },
      "lastUpdated": "2025-09-18T12:00:00Z",
      "firstUpdated": "2016-12-08T06:00:00Z",
      "measurements": [
        { "parameter": "pm25", "value": 28, "unit": "µg/m³", "lastUpdated": "2025-09-18T12:00:00Z" },
        { "parameter": "pm10", "value": 80, "unit": "µg/m³", "lastUpdated": "2025-09-18T12:00:00Z" },
        { "parameter": "no2", "value": 40, "unit": "µg/m³", "lastUpdated": "2025-09-18T12:00:00Z" }
      ]
    },
    {
      "id": 1011,
      "name": "Goiânia",
      "entity": "Brazilian Environmental Agency",
      "country": "BR",
      "sources": ["SEMAD"],
      "isMobile": false,
      "isAnalysis": true,
      "parameters": ["pm25", "o3"],
      "sensorType": "Government Monitor",
      "coordinates": { "latitude": -16.6869, "longitude": -49.2648 },
      "lastUpdated": "2025-09-18T12:00:00Z",
      "firstUpdated": "2019-09-14T09:00:00Z",
      "measurements": [
        { "parameter": "pm25", "value": 16, "unit": "µg/m³", "lastUpdated": "2025-09-18T12:00:00Z" },
        { "parameter": "o3", "value": 19, "unit": "ppb", "lastUpdated": "2025-09-18T12:00:00Z" }
      ]
    },
    {
      "id": 1012,
      "name": "Belém",
      "entity": "Brazilian Environmental Agency",
      "country": "BR",
      "sources": ["SEMAS"],
      "isMobile": false,
      "isAnalysis": true,
      "parameters": ["pm25", "pm10"],
      "sensorType": "Government Monitor",
      "coordinates": { "latitude": -1.4558, "longitude": -48.4902 },
      "lastUpdated": "2025-09-18T12:00:00Z",
      "firstUpdated": "2018-07-20T08:00:00Z",
      "measurements": [
        { "parameter": "pm25", "value": 39, "unit": "µg/m³", "lastUpdated": "2025-09-18T12:00:00Z" },
        { "parameter": "pm10", "value": 130, "unit": "µg/m³", "lastUpdated": "2025-09-18T12:00:00Z" }
      ]
    },
    {
      "id": 1013,
      "name": "Guarulhos",
      "entity": "Brazilian Environmental Agency",
      "country": "BR",
      "sources": ["CETESB"],
      "isMobile": false,
      "isAnalysis": true,
      "parameters": ["pm25", "pm10", "o3"],
      "sensorType": "Government Monitor",
      "coordinates": { "latitude": -23.4545, "longitude": -46.5333 },
      "lastUpdated": "2025-09-18T12:00:00Z",
      "firstUpdated": "2019-10-21T07:00:00Z",
      "measurements": [
        { "parameter": "pm25", "value": 26, "unit": "µg/m³", "lastUpdated": "2025-09-18T12:00:00Z" },
        { "parameter": "pm10", "value": 78, "unit": "µg/m³", "lastUpdated": "2025-09-18T12:00:00Z" },
        { "parameter": "o3", "value": 27, "unit": "ppb", "lastUpdated": "2025-09-18T12:00:00Z" }
      ]
    },
    {
      "id": 1014,
      "name": "Campinas",
      "entity": "Brazilian Environmental Agency",
      "country": "BR",
      "sources": ["CETESB"],
      "isMobile": false,
      "isAnalysis": true,
      "parameters": ["pm25", "o3"],
      "sensorType": "Government Monitor",
      "coordinates": { "latitude": -22.9056, "longitude": -47.0608 },
      "lastUpdated": "2025-09-18T12:00:00Z",
      "firstUpdated": "2020-01-05T08:00:00Z",
      "measurements": [
        { "parameter": "pm25", "value": 18, "unit": "µg/m³", "lastUpdated": "2025-09-18T12:00:00Z" },
        { "parameter": "o3", "value": 23, "unit": "ppb", "lastUpdated": "2025-09-18T12:00:00Z" }
      ]
    },
    {
      "id": 1015,
      "name": "São Luís",
      "entity": "Brazilian Environmental Agency",
      "country": "BR",
      "sources": ["SEMA"],
      "isMobile": false,
      "isAnalysis": true,
      "parameters": ["pm25", "pm10"],
      "sensorType": "Government Monitor",
      "coordinates": { "latitude": -2.5387, "longitude": -44.2825 },
      "lastUpdated": "2025-09-18T12:00:00Z",
      "firstUpdated": "2018-02-03T09:00:00Z",
      "measurements": [
        { "parameter": "pm25", "value": 23, "unit": "µg/m³", "lastUpdated": "2025-09-18T12:00:00Z" },
        { "parameter": "pm10", "value": 75, "unit": "µg/m³", "lastUpdated": "2025-09-18T12:00:00Z" }
      ]
    }
  ]
};

export class AirQualityService {
  private static instance: AirQualityService;

  static getInstance(): AirQualityService {
    if (!AirQualityService.instance) {
      AirQualityService.instance = new AirQualityService();
    }
    return AirQualityService.instance;
  }

  async getLocationsByCountry(country: string = 'BR', limit: number = 100): Promise<AirQualityData> {
    // Return mock data instead of calling API
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockData);
      }, 500); // simulate network delay
    });
  }
}
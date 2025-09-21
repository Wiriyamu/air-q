// Mock data for Brazilian cities air quality locations and measurements

export const brazilianCities = [
  {
    id: 1,
    city: "São Paulo",
    country: "BR",
    location: "SP - Centro",
    measurements: [
      { parameter: "pm25", value: 12, unit: "µg/m³", lastUpdated: "2024-04-26T10:00:00Z" },
      { parameter: "pm10", value: 20, unit: "µg/m³", lastUpdated: "2024-04-26T10:00:00Z" }
    ]
  },
  {
    id: 2,
    city: "Rio de Janeiro",
    country: "BR",
    location: "RJ - Copacabana",
    measurements: [
      { parameter: "pm25", value: 15, unit: "µg/m³", lastUpdated: "2024-04-26T10:00:00Z" },
      { parameter: "pm10", value: 25, unit: "µg/m³", lastUpdated: "2024-04-26T10:00:00Z" }
    ]
  },
  {
    id: 3,
    city: "Belo Horizonte",
    country: "BR",
    location: "MG - Centro",
    measurements: [
      { parameter: "pm25", value: 10, unit: "µg/m³", lastUpdated: "2024-04-26T10:00:00Z" },
      { parameter: "pm10", value: 18, unit: "µg/m³", lastUpdated: "2024-04-26T10:00:00Z" }
    ]
  }
];

export const measurementsMock = (locationId: number) => {
  const location = brazilianCities.find(loc => loc.id === locationId);
  return location ? location.measurements : [];
};

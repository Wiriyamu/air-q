import { AirQualityLevel, AirQualityStandard } from '@/types/air-quality';

// WHO and CONAMA standards for air quality parameters
export const airQualityStandards: AirQualityStandard[] = [
  {
    parameter: 'pm25',
    levels: [
      { level: 'good', min: 0, max: 15, description: 'Boa', healthAdvice: 'A qualidade do ar é considerada satisfatória e a poluição do ar representa pouco ou nenhum risco.' },
      { level: 'moderate', min: 15.1, max: 40, description: 'Moderada', healthAdvice: 'A qualidade do ar é aceitável para a maioria das pessoas. Pessoas sensíveis podem ter sintomas leves.' },
      { level: 'unhealthy-sensitive', min: 40.1, max: 65, description: 'Prejudicial a grupos sensíveis', healthAdvice: 'Grupos sensíveis podem ter problemas de saúde. O público geral não deve ser afetado.' },
      { level: 'unhealthy', min: 65.1, max: 150, description: 'Prejudicial', healthAdvice: 'Todos podem começar a ter problemas de saúde; grupos sensíveis podem ter problemas mais sérios.' },
      { level: 'very-unhealthy', min: 150.1, max: 250, description: 'Muito prejudicial', healthAdvice: 'Alerta de saúde: todos podem ter problemas de saúde mais sérios.' },
      { level: 'hazardous', min: 250.1, max: Infinity, description: 'Perigosa', healthAdvice: 'Emergência de saúde: toda a população pode ser afetada.' }
    ]
  },
  {
    parameter: 'pm10',
    levels: [
      { level: 'good', min: 0, max: 50, description: 'Boa', healthAdvice: 'A qualidade do ar é considerada satisfatória.' },
      { level: 'moderate', min: 50.1, max: 100, description: 'Moderada', healthAdvice: 'A qualidade do ar é aceitável para a maioria das pessoas.' },
      { level: 'unhealthy-sensitive', min: 100.1, max: 150, description: 'Prejudicial a grupos sensíveis', healthAdvice: 'Grupos sensíveis podem ter problemas de saúde.' },
      { level: 'unhealthy', min: 150.1, max: 200, description: 'Prejudicial', healthAdvice: 'Todos podem começar a ter problemas de saúde.' },
      { level: 'very-unhealthy', min: 200.1, max: 300, description: 'Muito prejudicial', healthAdvice: 'Alerta de saúde para todos.' },
      { level: 'hazardous', min: 300.1, max: Infinity, description: 'Perigosa', healthAdvice: 'Emergência de saúde.' }
    ]
  },
  {
    parameter: 'no2',
    levels: [
      { level: 'good', min: 0, max: 40, description: 'Boa', healthAdvice: 'A qualidade do ar é considerada satisfatória.' },
      { level: 'moderate', min: 40.1, max: 80, description: 'Moderada', healthAdvice: 'A qualidade do ar é aceitável para a maioria das pessoas.' },
      { level: 'unhealthy-sensitive', min: 80.1, max: 180, description: 'Prejudicial a grupos sensíveis', healthAdvice: 'Grupos sensíveis podem ter problemas respiratórios.' },
      { level: 'unhealthy', min: 180.1, max: 280, description: 'Prejudicial', healthAdvice: 'Todos podem ter problemas respiratórios.' },
      { level: 'very-unhealthy', min: 280.1, max: 400, description: 'Muito prejudicial', healthAdvice: 'Sérios problemas respiratórios para todos.' },
      { level: 'hazardous', min: 400.1, max: Infinity, description: 'Perigosa', healthAdvice: 'Emergência respiratória.' }
    ]
  },
  {
    parameter: 'o3',
    levels: [
      { level: 'good', min: 0, max: 100, description: 'Boa', healthAdvice: 'A qualidade do ar é considerada satisfatória para atividades ao ar livre.' },
      { level: 'moderate', min: 100.1, max: 160, description: 'Moderada', healthAdvice: 'A qualidade do ar é aceitável. Pessoas muito sensíveis devem considerar reduzir atividades prolongadas ao ar livre.' },
      { level: 'unhealthy-sensitive', min: 160.1, max: 200, description: 'Prejudicial a grupos sensíveis', healthAdvice: 'Grupos sensíveis devem reduzir exercícios prolongados ao ar livre.' },
      { level: 'unhealthy', min: 200.1, max: 300, description: 'Prejudicial', healthAdvice: 'Todos devem reduzir exercícios prolongados ao ar livre.' },
      { level: 'very-unhealthy', min: 300.1, max: 400, description: 'Muito prejudicial', healthAdvice: 'Todos devem evitar exercícios ao ar livre.' },
      { level: 'hazardous', min: 400.1, max: Infinity, description: 'Perigosa', healthAdvice: 'Todos devem permanecer em ambientes fechados.' }
    ]
  },
  {
    parameter: 'so2',
    levels: [
      { level: 'good', min: 0, max: 20, description: 'Boa', healthAdvice: 'A qualidade do ar é considerada satisfatória.' },
      { level: 'moderate', min: 20.1, max: 80, description: 'Moderada', healthAdvice: 'A qualidade do ar é aceitável para a maioria das pessoas.' },
      { level: 'unhealthy-sensitive', min: 80.1, max: 365, description: 'Prejudicial a grupos sensíveis', healthAdvice: 'Pessoas com doenças respiratórias devem evitar atividades ao ar livre.' },
      { level: 'unhealthy', min: 365.1, max: 800, description: 'Prejudicial', healthAdvice: 'Todos podem ter irritação respiratória.' },
      { level: 'very-unhealthy', min: 800.1, max: 1600, description: 'Muito prejudicial', healthAdvice: 'Sérios problemas respiratórios para todos.' },
      { level: 'hazardous', min: 1600.1, max: Infinity, description: 'Perigosa', healthAdvice: 'Emergência respiratória.' }
    ]
  }
];

export function getAirQualityLevel(parameter: string, value: number): AirQualityLevel {
  const standard = airQualityStandards.find(s => s.parameter === parameter);
  if (!standard) return 'moderate';

  const level = standard.levels.find(l => value >= l.min && value <= l.max);
  return level?.level || 'hazardous';
}

export function getAirQualityInfo(parameter: string, value: number) {
  const standard = airQualityStandards.find(s => s.parameter === parameter);
  if (!standard) return null;

  const level = standard.levels.find(l => value >= l.min && value <= l.max);
  return level || null;
}

export function getParameterName(parameter: string): string {
  const names: Record<string, string> = {
    'pm25': 'PM2.5',
    'pm10': 'PM10',
    'no2': 'NO₂',
    'so2': 'SO₂',
    'o3': 'O₃',
    'co': 'CO'
  };
  return names[parameter] || parameter.toUpperCase();
}

export function getParameterUnit(parameter: string): string {
  const units: Record<string, string> = {
    'pm25': 'µg/m³',
    'pm10': 'µg/m³',
    'no2': 'µg/m³',
    'so2': 'µg/m³',
    'o3': 'µg/m³',
    'co': 'mg/m³'
  };
  return units[parameter] || 'µg/m³';
}

// Brazilian cities to monitor
export const brazilianCities = [
  'São Paulo',
  'Rio de Janeiro',
  'Brasília',
  'Salvador',
  'Fortaleza',
  'Belo Horizonte',
  'Manaus',
  'Curitiba',
  'Recife',
  'Porto Alegre',
  'Goiânia',
  'Belém',
  'Guarulhos',
  'Campinas',
  'São Luís'
];
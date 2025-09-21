import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getAirQualityInfo, getAirQualityLevel, getParameterName, getParameterUnit } from '@/lib/air-quality';
import { AirQualityMeasurement } from '@/types/air-quality';
import { formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { AlertTriangle, Clock, MapPin } from 'lucide-react';

interface AirQualityCardProps {
  cityName: string;
  country: string;
  measurements: AirQualityMeasurement[];
  lastUpdated: string;
  coordinates?: {
    latitude: number;
    longitude: number;
  };
}

const levelColors = {
  'good': 'bg-air-good hover:bg-air-good text-air-good-foreground',
  'moderate': 'bg-air-moderate hover:bg-air-moderate text-air-moderate-foreground',
  'unhealthy-sensitive': 'bg-air-unhealthy-sensitive hover:bg-unhealthy-sensitive text-air-unhealthy-sensitive-foreground',
  'unhealthy': 'bg-air-unhealthy hover:bg-air-unhealthy text-air-unhealthy-foreground',
  'very-unhealthy': 'bg-air-very-unhealthy hover:bg-air-very-unhealthy text-air-very-unhealthy-foreground',
  'hazardous': 'bg-air-hazardous hover:bg-air-hazardous text-air-hazardous-foreground'
};

export function AirQualityCard({ cityName, measurements, lastUpdated }: AirQualityCardProps) {
  const pm25Measurement = measurements.find(m => m.parameter === 'pm25');
  const primaryLevel = pm25Measurement ? getAirQualityLevel('pm25', pm25Measurement.value) : 'moderate';
  const primaryInfo = pm25Measurement ? getAirQualityInfo('pm25', pm25Measurement.value) : null;

  const timeAgo = formatDistanceToNow(new Date(lastUpdated), {
    addSuffix: true,
    locale: ptBR
  });

  return (
    <Card className="shadow-card hover:shadow-elevated transition-shadow duration-300">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-lg">
            <MapPin className="h-4 w-4 text-primary" />
            {cityName}
          </CardTitle>
          <Badge className={levelColors[primaryLevel]}>
            {primaryInfo?.description || 'Dados indisponíveis'}
          </Badge>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Clock className="h-3 w-3" />
          Atualizado {timeAgo}
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Primary pollutant (PM2.5) */}
        {pm25Measurement && (
          <div className="bg-muted/50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium text-sm">
                {getParameterName(pm25Measurement.parameter)}
              </span>
              <span className="text-2xl font-bold">
                {pm25Measurement.value.toFixed(1)} {getParameterUnit(pm25Measurement.parameter)}
              </span>
            </div>
            {primaryInfo && (
              <p className="text-xs text-muted-foreground">
                {primaryInfo.healthAdvice}
              </p>
            )}
          </div>
        )}

        {/* Other measurements */}
        <div className="grid grid-cols-2 gap-3">
          {measurements
            .filter(m => m.parameter !== 'pm25')
            .slice(0, 4)
            .map((measurement, index) => {
              const level = getAirQualityLevel(measurement.parameter, measurement.value);
              return (
                <div key={index} className="bg-background border rounded-lg p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-muted-foreground">
                      {getParameterName(measurement.parameter)}
                    </span>
                    <div className={`w-2 h-2 rounded-full ${levelColors[level].split(' ')[0]}`} />
                  </div>
                  <div className="mt-1">
                    <span className="text-sm font-semibold">
                      {measurement.value.toFixed(1)}
                    </span>
                    <span className="text-xs text-muted-foreground ml-1">
                      {getParameterUnit(measurement.parameter)}
                    </span>
                  </div>
                </div>
              );
            })}
        </div>

        {/* Health warning if needed */}
        {['unhealthy', 'very-unhealthy', 'hazardous'].includes(primaryLevel) && (
          <div className="flex items-start gap-2 p-3 bg-destructive/10 rounded-lg border border-destructive/20">
            <AlertTriangle className="h-4 w-4 text-destructive mt-0.5 flex-shrink-0" />
            <div className="text-sm">
              <p className="font-medium text-destructive">Alerta de Saúde</p>
              <p className="text-muted-foreground text-xs mt-1">
                Recomenda-se evitar atividades ao ar livre prolongadas.
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
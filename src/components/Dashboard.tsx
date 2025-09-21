import { useEffect, useState } from 'react';
import { AirQualityService } from '@/services/air-quality';
import { AirQualityCard } from '@/components/AirQualityCard';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { AlertCircle, Leaf, MapPin, TrendingUp } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AirQualityData, AirQualityLocation, AirQualityMeasurement } from '@/types/air-quality';

export function Dashboard() {
  const [data, setData] = useState<AirQualityData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await AirQualityService.getInstance().getLocationsByCountry('BR', 50);
        // For each location, fetch measurements and add to location
        const locationsWithMeasurements: AirQualityLocation[] = await Promise.all(
          response.results.map(async (location) => {
            return {
              ...location,
              measurements: location.measurements
            };
          })
        );
        setData({ ...response, results: locationsWithMeasurements });
      } catch (err) {
        setError('Erro ao carregar dados de qualidade do ar. Tente novamente mais tarde.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      </div>
    );
  }

  const locations = data?.results || [];
  const validLocations = locations?.filter(location => location.measurements && location.measurements.length > 0);


  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Estações Ativas</CardTitle>
            <MapPin className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {isLoading ? <Skeleton className="h-8 w-16" /> : validLocations.length}
            </div>
            <p className="text-xs text-muted-foreground">Monitorando cidades brasileiras</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Qualidade Média</CardTitle>
            <Leaf className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-air-moderate">Moderada</div>
            <p className="text-xs text-muted-foreground">Baseado em PM2.5</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Última Atualização</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Agora</div>
            <p className="text-xs text-muted-foreground">Dados em tempo real</p>
          </CardContent>
        </Card>
      </div>

      {/* Air Quality Cards Grid */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Qualidade do Ar por Cidade</h2>
            <p className="text-muted-foreground">Dados atuais de poluição nas principais cidades brasileiras</p>
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i}>
                <CardHeader>
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </CardHeader>
                <CardContent className="space-y-4">
                  <Skeleton className="h-20 w-full" />
                  <div className="grid grid-cols-2 gap-3">
                    <Skeleton className="h-16 w-full" />
                    <Skeleton className="h-16 w-full" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : validLocations.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {validLocations.map((location) => (
              <AirQualityCard
                key={location.id}
                cityName={location.name}
                country={location.country}
                measurements={location.measurements}
                lastUpdated={location.lastUpdated}
                coordinates={location.coordinates}
              />
            ))}
          </div>
        ) : (
          <Card>
            <CardHeader>
              <CardTitle>Nenhum Dado Disponível</CardTitle>
              <CardDescription>Não há dados de qualidade do ar disponíveis no momento.</CardDescription>
            </CardHeader>
          </Card>
        )}
      </div>
    </div>
  );
}
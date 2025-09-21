import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Header } from '@/components/Header';
import { airQualityStandards } from '@/lib/air-quality';
import { AlertTriangle, CheckCircle, Info, XCircle } from 'lucide-react';

const levelIcons = {
  'good': CheckCircle,
  'moderate': Info,
  'unhealthy-sensitive': AlertTriangle,
  'unhealthy': XCircle,
  'very-unhealthy': XCircle,
  'hazardous': XCircle
};

const levelColors = {
  'good': 'bg-air-good text-air-good-foreground',
  'moderate': 'bg-air-moderate text-air-moderate-foreground',
  'unhealthy-sensitive': 'bg-air-unhealthy-sensitive text-air-unhealthy-sensitive-foreground',
  'unhealthy': 'bg-air-unhealthy text-air-unhealthy-foreground',
  'very-unhealthy': 'bg-air-very-unhealthy text-air-very-unhealthy-foreground',
  'hazardous': 'bg-air-hazardous text-air-hazardous-foreground'
};

export default function Standards() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-16 space-y-16">
        {/* Header */}
        <div className="text-center space-y-6">
          <Badge variant="secondary" className="mb-4">Padrões de Qualidade do Ar</Badge>
          <h1 className="text-4xl md:text-5xl font-bold">
            Diretrizes OMS e CONAMA
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Entenda os padrões internacionais e nacionais utilizados para classificar
            a qualidade do ar e seus impactos na saúde pública.
          </p>
        </div>

        {/* Introduction */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Sobre os Padrões</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              Os padrões de qualidade do ar são estabelecidos por organizações internacionais e nacionais
              com base em evidências científicas sobre os efeitos dos poluentes na saúde humana.
              Nossa plataforma utiliza as diretrizes da Organização Mundial da Saúde (OMS) e as
              resoluções do Conselho Nacional do Meio Ambiente (CONAMA).
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
              <div className="space-y-2">
                <h4 className="font-semibold">Organização Mundial da Saúde (OMS)</h4>
                <p className="text-sm text-muted-foreground">
                  Estabelece diretrizes globais baseadas em evidências científicas sobre
                  os impactos dos poluentes atmosféricos na saúde.
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold">CONAMA (Brasil)</h4>
                <p className="text-sm text-muted-foreground">
                  Define os padrões nacionais de qualidade do ar no Brasil, adaptados
                  às condições locais e regulamentações ambientais.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Standards for each pollutant */}
        {airQualityStandards.map((standard) => (
          <Card key={standard.parameter}>
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-3">
                {standard.parameter === 'pm25' && '🦠 Material Particulado 2.5 (PM2.5)'}
                {standard.parameter === 'pm10' && '💨 Material Particulado 10 (PM10)'}
                {standard.parameter === 'no2' && '🏭 Dióxido de Nitrogênio (NO₂)'}
                {standard.parameter === 'o3' && '☀️ Ozônio (O₃)'}
                {standard.parameter === 'so2' && '🏭 Dióxido de Enxofre (SO₂)'}
              </CardTitle>
              <CardDescription>
                {standard.parameter === 'pm25' && 'Partículas com diâmetro menor que 2.5 micrômetros'}
                {standard.parameter === 'pm10' && 'Partículas com diâmetro menor que 10 micrômetros'}
                {standard.parameter === 'no2' && 'Gás produzido principalmente pela queima de combustíveis fósseis'}
                {standard.parameter === 'o3' && 'Gás formado pela reação de poluentes com a luz solar, concentra-se mais durante o dia'}
                {standard.parameter === 'so2' && 'Gás produzido pela queima de combustíveis com enxofre, principalmente em indústrias'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {standard.levels.map((level) => {
                  const Icon = levelIcons[level.level];
                  return (
                    <div key={level.level} className="border rounded-lg p-4">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0">
                          <Badge className={levelColors[level.level]}>
                            <Icon className="h-3 w-3 mr-2" />
                            {level.description}
                          </Badge>
                        </div>

                        <div className="flex-1 space-y-2">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold">
                              {level.min} - {level.max === Infinity ? '∞' : level.max} µg/m³
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {level.healthAdvice}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        ))}

        {/* Health Recommendations */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Recomendações de Saúde</CardTitle>
            <CardDescription>
              Como se proteger em diferentes níveis de qualidade do ar
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-air-good" />
                  Qualidade Boa a Moderada
                </h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Atividades ao ar livre são seguras</li>
                  <li>• Exercícios físicos podem ser praticados normalmente</li>
                  <li>• Não há restrições especiais</li>
                  <li>• Aproveite para sair e se exercitar</li>
                </ul>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-air-unhealthy" />
                  Qualidade Prejudicial
                </h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Evite exercícios intensos ao ar livre</li>
                  <li>• Pessoas sensíveis devem ficar em ambientes fechados</li>
                  <li>• Use máscara N95 se precisar sair</li>
                  <li>• Mantenha janelas fechadas</li>
                  <li>• Considere usar purificadores de ar</li>
                </ul>
              </div>
            </div>

            <div className="mt-8 p-4 bg-muted rounded-lg">
              <h4 className="font-semibold mb-2">Grupos Sensíveis</h4>
              <p className="text-sm text-muted-foreground">
                Crianças, idosos, pessoas com doenças cardíacas ou respiratórias, e mulheres grávidas
                são mais sensíveis à poluição do ar e devem tomar precauções extras durante períodos
                de qualidade do ar prejudicial.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Additional Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Principais Fontes de Poluição</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• <strong>Veículos:</strong> Emissões de carros, motos e caminhões</li>
                <li>• <strong>Indústrias:</strong> Processos industriais e chaminés</li>
                <li>• <strong>Queimadas:</strong> Queima de biomassa e incêndios florestais</li>
                <li>• <strong>Construção:</strong> Obras e movimentação de terra</li>
                <li>• <strong>Doméstica:</strong> Queima de lenha e carvão</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Como Melhorar a Qualidade do Ar</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Use transporte público ou bicicleta</li>
                <li>• Apoie políticas de energia limpa</li>
                <li>• Plante árvores e cuide de jardins</li>
                <li>• Evite queimadas urbanas</li>
                <li>• Escolha produtos com menor pegada de carbono</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
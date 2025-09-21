import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dashboard } from '@/components/Dashboard';
import { Header } from '@/components/Header';
import { ArrowRight, Shield, TrendingUp, Users, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      {/* Hero Section */}
      <section className="relative bg-gradient-hero text-white py-20 px-4">
        <div className="absolute inset-0 bg-black/20" />
        <div className="container mx-auto relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Monitore a Qualidade do Ar no
              <span className="block text-yellow-300">Brasil</span>
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-2xl mx-auto">
              Dados em tempo real sobre a poluição atmosférica nas principais cidades brasileiras,
              baseados em padrões da OMS e CONAMA.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="default" asChild>
                <a href="#dashboard">
                  Ver Dados Atuais
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button size="lg" variant="outline" className="border-white text-black hover:bg-white hover:text-primary" asChild>
                <Link to="/about">
                  Saiba Mais
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-background">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Por que monitorar a qualidade do ar?</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              A poluição do ar afeta milhões de pessoas no Brasil. Nosso sistema oferece informações
              precisas para proteger sua saúde e a de sua família.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center">
              <CardHeader>
                <Shield className="h-12 w-12 text-air-good mx-auto mb-4" />
                <CardTitle className="text-lg">Proteção à Saúde</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Alertas em tempo real sobre níveis perigosos de poluição para grupos sensíveis.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <TrendingUp className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle className="text-lg">Dados Precisos</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Informações coletadas de estações oficiais e validadas por órgãos internacionais.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Users className="h-12 w-12 text-air-moderate mx-auto mb-4" />
                <CardTitle className="text-lg">Conscientização</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Educação sobre os impactos da poluição e dicas para se proteger.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Zap className="h-12 w-12 text-destructive mx-auto mb-4" />
                <CardTitle className="text-lg">Tempo Real</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Atualizações constantes dos níveis de poluição em sua cidade.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Dashboard Section */}
      <section id="dashboard" className="py-16 bg-muted/20">
        <Dashboard />
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Mantenha-se Informado</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
            Acompanhe os dados de qualidade do ar e receba alertas sobre condições prejudiciais
            à saúde em sua região.
          </p>
        </div>
      </section>
    </div>
  );
}
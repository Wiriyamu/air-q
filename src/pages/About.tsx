import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Header } from '@/components/Header';
import { Heart, Target, Globe, Database, Shield, Lightbulb } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-16 space-y-16">
        {/* Hero Section */}
        <div className="text-center space-y-6">
          <Badge variant="secondary" className="mb-4">Sobre o Projeto</Badge>
          <h1 className="text-4xl md:text-5xl font-bold">
            AirQ Brasil
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Um sistema de monitoramento da qualidade do ar focado na conscientização e proteção
            da saúde pública no Brasil, utilizando dados da API OpenAQ e padrões internacionais.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <Target className="h-12 w-12 text-primary mb-4" />
              <CardTitle className="text-2xl">Nossa Missão</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base leading-relaxed">
                Fornecer informações acessíveis e precisas sobre a qualidade do ar no Brasil,
                capacitando cidadãos a tomar decisões informadas sobre sua saúde e bem-estar,
                especialmente em relação à exposição à poluição atmosférica.
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Heart className="h-12 w-12 text-destructive mb-4" />
              <CardTitle className="text-2xl">Nossa Visão</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base leading-relaxed">
                Ser a principal plataforma de referência para monitoramento da qualidade do ar
                no Brasil, contribuindo para a conscientização ambiental e a melhoria da saúde
                pública através da transparência de dados ambientais.
              </CardDescription>
            </CardContent>
          </Card>
        </div>

        {/* Key Features */}
        <div className="space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">Funcionalidades Principais</h2>
            <p className="text-muted-foreground text-lg">
              Desenvolvido com foco na experiência do usuário e precisão dos dados
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <Database className="h-8 w-8 text-primary mb-3" />
                <CardTitle>Dados em Tempo Real</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Coleta e exibição de dados atualizados da API OpenAQ, com informações
                  sobre PM2.5, PM10, NO₂ e outros poluentes importantes.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Shield className="h-8 w-8 text-air-good mb-3" />
                <CardTitle>Padrões Internacionais</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Comparação com diretrizes da OMS e resoluções do CONAMA para
                  classificação precisa dos níveis de qualidade do ar.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Lightbulb className="h-8 w-8 text-air-moderate mb-3" />
                <CardTitle>Educação e Conscientização</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Informações sobre impactos na saúde, dicas de proteção e
                  orientações para diferentes grupos de risco.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Technical Details */}
        <div className="space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">Especificações Técnicas</h2>
            <p className="text-muted-foreground text-lg">
              Construído com tecnologias modernas para performance e confiabilidade
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="h-5 w-5" />
                  Tecnologias Utilizadas
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">React</Badge>
                  <Badge variant="secondary">TypeScript</Badge>
                  <Badge variant="secondary">Tailwind CSS</Badge>
                  <Badge variant="secondary">React Router</Badge>
                  <Badge variant="secondary">Shadcn/ui</Badge>
                  <Badge variant="secondary">OpenAQ API</Badge>
                </div>
                <p className="text-sm text-muted-foreground mt-4">
                  Stack moderna com foco em performance, acessibilidade e experiência do usuário.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Requisitos Atendidos</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-air-good rounded-full" />
                    <span className="text-sm">Site responsivo e acessível</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-air-good rounded-full" />
                    <span className="text-sm">Tempo de resposta &lt; 5s</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-air-good rounded-full" />
                    <span className="text-sm">Compatibilidade com navegadores modernos</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-air-good rounded-full" />
                    <span className="text-sm">API pública e gratuita</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-air-good rounded-full" />
                    <span className="text-sm">Código reprodutível via GitHub</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Data Sources */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Fonte dos Dados</CardTitle>
            <CardDescription>
              Informações sobre a origem e confiabilidade dos dados apresentados
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2">OpenAQ API</h4>
              <p className="text-muted-foreground">
                Plataforma global de dados de qualidade do ar que agrega informações de
                estações de monitoramento governamentais e organizações de pesquisa ao
                redor do mundo. Os dados são validados e padronizados para garantir qualidade.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-2">Padrões de Referência</h4>
              <p className="text-muted-foreground">
                Utilizamos as diretrizes da Organização Mundial da Saúde (OMS) e as
                resoluções do Conselho Nacional do Meio Ambiente (CONAMA) para classificar
                os níveis de qualidade do ar e fornecer recomendações de saúde apropriadas.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Contact/Contribute */}
        <div className="text-center space-y-6 py-8">
          <h2 className="text-3xl font-bold">Contribua com o Projeto</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Este é um projeto de código aberto focado no bem público.
            Contribuições, sugestões e feedbacks são sempre bem-vindos.
          </p>
          <div className="flex justify-center">
            <Badge variant="outline" className="px-4 py-2">
              Desenvolvido com ❤️ para o Brasil
            </Badge>
          </div>
        </div>
      </div>
    </div>
  );
}
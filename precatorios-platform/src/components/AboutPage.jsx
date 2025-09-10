import { Link } from 'react-router-dom'
import { ArrowLeft, Shield, Users, Award, Target } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const AboutPage = () => {
  const teamMembers = [
    {
      name: "Ana Silva",
      role: "CEO & Fundadora",
      description: "Especialista em mercado financeiro com 15 anos de experiência em precatórios.",
      image: "/api/placeholder/150/150"
    },
    {
      name: "Carlos Santos",
      role: "CTO",
      description: "Engenheiro de software com expertise em fintech e sistemas seguros.",
      image: "/api/placeholder/150/150"
    },
    {
      name: "Maria Costa",
      role: "Diretora Jurídica",
      description: "Advogada especializada em direito público e precatórios há 12 anos.",
      image: "/api/placeholder/150/150"
    },
    {
      name: "João Oliveira",
      role: "Diretor Comercial",
      description: "Especialista em relacionamento com investidores e desenvolvimento de negócios.",
      image: "/api/placeholder/150/150"
    }
  ]

  const partners = [
    {
      name: "Banco Seguro S.A.",
      description: "Parceiro financeiro para processamento de pagamentos",
      logo: "/api/placeholder/120/60"
    },
    {
      name: "Escritório Jurídico Especializado",
      description: "Consultoria jurídica especializada em precatórios",
      logo: "/api/placeholder/120/60"
    },
    {
      name: "TechSecurity",
      description: "Soluções de segurança e criptografia",
      logo: "/api/placeholder/120/60"
    },
    {
      name: "Auditoria & Compliance",
      description: "Auditoria independente e compliance regulatório",
      logo: "/api/placeholder/120/60"
    }
  ]

  const values = [
    {
      icon: <Shield className="w-8 h-8 text-blue-600" />,
      title: "Segurança",
      description: "Garantimos a máxima segurança em todas as transações com criptografia de ponta e verificação rigorosa de documentos."
    },
    {
      icon: <Users className="w-8 h-8 text-blue-600" />,
      title: "Transparência",
      description: "Processo completamente transparente, com acompanhamento em tempo real e informações claras sobre cada etapa."
    },
    {
      icon: <Award className="w-8 h-8 text-blue-600" />,
      title: "Excelência",
      description: "Buscamos sempre a excelência no atendimento e na qualidade dos nossos serviços, superando expectativas."
    },
    {
      icon: <Target className="w-8 h-8 text-blue-600" />,
      title: "Resultados",
      description: "Focamos em entregar resultados concretos, conectando eficientemente cedentes e investidores."
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Link to="/" className="flex items-center text-blue-600 hover:text-blue-700 transition-colors">
                <ArrowLeft className="w-5 h-5 mr-2" />
                Voltar ao início
              </Link>
              <h1 className="text-2xl font-bold text-gray-900">Sobre Nós</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Link to="/marketplace">
                <Button variant="outline">Marketplace</Button>
              </Link>
              <Link to="/login">
                <Button className="btn-primary">Entrar</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-gradient text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Revolucionando o mercado de precatórios
          </h1>
          <p className="text-xl opacity-90 max-w-3xl mx-auto">
            Somos uma plataforma inovadora que conecta cedentes e investidores, 
            proporcionando segurança, transparência e eficiência nas negociações de precatórios.
          </p>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nossa Missão, Visão e Valores
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Construímos nossa empresa sobre pilares sólidos que guiam todas as nossas decisões e ações.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            <Card className="text-center">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-blue-600">Missão</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Democratizar o acesso ao mercado de precatórios, oferecendo uma plataforma segura, 
                  transparente e eficiente que conecte cedentes e investidores, gerando valor para ambas as partes.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-blue-600">Visão</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Ser a principal plataforma de negociação de precatórios no Brasil, reconhecida pela 
                  excelência, inovação e confiabilidade em nossos serviços.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-blue-600">Valores</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Segurança, transparência, excelência e foco em resultados são os valores que 
                  norteiam nossa atuação e relacionamento com clientes e parceiros.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Values Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="bg-blue-100 rounded-full p-4">
                    {value.icon}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nossa Equipe
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Profissionais experientes e apaixonados por inovação, dedicados a oferecer 
              a melhor experiência em negociação de precatórios.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardContent className="pt-6">
                  <div className="w-24 h-24 bg-gray-300 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Users className="w-12 h-12 text-gray-500" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{member.name}</h3>
                  <p className="text-blue-600 font-medium mb-3">{member.role}</p>
                  <p className="text-sm text-gray-600">{member.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nossos Parceiros
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Trabalhamos com os melhores parceiros do mercado para garantir 
              segurança, qualidade e excelência em nossos serviços.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {partners.map((partner, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardContent className="pt-6">
                  <div className="w-20 h-12 bg-gray-200 rounded mx-auto mb-4 flex items-center justify-center">
                    <span className="text-xs text-gray-500">LOGO</span>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{partner.name}</h3>
                  <p className="text-sm text-gray-600">{partner.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Company Stats */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Números que Comprovam Nossa Excelência
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <p className="text-blue-100">Precatórios Negociados</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">R$ 50M+</div>
              <p className="text-blue-100">Volume Transacionado</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">1000+</div>
              <p className="text-blue-100">Clientes Satisfeitos</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">99.8%</div>
              <p className="text-blue-100">Taxa de Sucesso</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Pronto para fazer parte da nossa história?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Junte-se a milhares de clientes que já confiam em nossa plataforma 
            para negociar precatórios com segurança e transparência.
          </p>
          <div className="space-x-4">
            <Link to="/login">
              <Button size="lg" className="btn-primary px-8 py-4 text-lg font-semibold">
                Começar Agora
              </Button>
            </Link>
            <Link to="/contato">
              <Button size="lg" variant="outline" className="px-8 py-4 text-lg font-semibold">
                Fale Conosco
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Precatórios</h3>
              <p className="text-gray-400">
                Plataforma segura e transparente para negociação de precatórios.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Empresa</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link to="/sobre" className="hover:text-white transition-colors">Sobre Nós</Link></li>
                <li><a href="#" className="hover:text-white transition-colors">Equipe</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Parceiros</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Suporte</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link to="/contato" className="hover:text-white transition-colors">Contato</Link></li>
                <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Ajuda</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Termos de Uso</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Política de Privacidade</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Compliance</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Plataforma de Precatórios. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default AboutPage


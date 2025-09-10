import { useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  Calculator, 
  Shield, 
  Search, 
  TrendingUp, 
  Zap, 
  HandHeart,
  DollarSign,
  ChevronRight,
  Menu,
  X
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

const LandingPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [simulatorValue, setSimulatorValue] = useState('')
  const [simulatorDiscount, setSimulatorDiscount] = useState('')
  const [simulatorResult, setSimulatorResult] = useState(null)

  const calculateDiscount = () => {
    if (simulatorValue && simulatorDiscount) {
      const value = parseFloat(simulatorValue.replace(/[^\d,]/g, '').replace(',', '.'))
      const discount = parseFloat(simulatorDiscount)
      const result = value * (1 - discount / 100)
      setSimulatorResult(result)
    }
  }

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value)
  }

  const benefits = [
    {
      icon: <Zap className="w-8 h-8 text-blue-600" />,
      title: "Rapidez",
      description: "Pagamento via PIX",
      detail: "Receba seu dinheiro de forma rápida e segura através do PIX, sem burocracias desnecessárias."
    },
    {
      icon: <Shield className="w-8 h-8 text-blue-600" />,
      title: "Segurança",
      description: "Segurança jurídica",
      detail: "Todas as transações são respaldadas por documentação jurídica completa e verificada."
    },
    {
      icon: <Search className="w-8 h-8 text-blue-600" />,
      title: "Transparência",
      description: "Processo transparente",
      detail: "Acompanhe cada etapa da negociação com total transparência e clareza."
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-blue-600" />,
      title: "Retorno",
      description: "Retorno atrativo",
      detail: "Oportunidade de investimento com retornos atrativos para investidores qualificados."
    }
  ]

  const processSteps = [
    {
      icon: <Calculator className="w-12 h-12 text-blue-600" />,
      title: "Simulação",
      description: "Calcule o valor do seu deságio de forma rápida e precisa"
    },
    {
      icon: <HandHeart className="w-12 h-12 text-blue-600" />,
      title: "Negociação",
      description: "Conecte-se com investidores interessados em seu precatório"
    },
    {
      icon: <DollarSign className="w-12 h-12 text-blue-600" />,
      title: "Pagamento",
      description: "Receba o valor acordado via PIX de forma segura e rápida"
    }
  ]

  const testimonials = [
    {
      name: "Maria Silva",
      role: "Cedente",
      content: "Consegui vender meu precatório de forma rápida e segura. O processo foi muito transparente e recebi o pagamento via PIX no mesmo dia da assinatura.",
      rating: 5
    },
    {
      name: "João Santos",
      role: "Investidor",
      content: "Excelente plataforma para investir em precatórios. A documentação é completa e o retorno tem sido muito satisfatório.",
      rating: 5
    },
    {
      name: "Ana Costa",
      role: "Cedente",
      content: "Recomendo a plataforma. Tive todo o suporte necessário durante o processo e consegui um bom valor pelo meu precatório.",
      rating: 5
    }
  ]

  const faqItems = [
    {
      question: "O que são precatórios?",
      answer: "Precatórios são títulos de crédito emitidos pelo Poder Judiciário para pagamento de dívidas do poder público, reconhecidas por sentença judicial transitada em julgado."
    },
    {
      question: "Como funciona o deságio?",
      answer: "O deságio é o desconto aplicado sobre o valor do precatório para sua venda antecipada. O cedente recebe um valor menor, mas de forma imediata, enquanto o investidor aguarda o pagamento integral."
    },
    {
      question: "É seguro vender meu precatório?",
      answer: "Sim, nossa plataforma garante total segurança jurídica. Todos os documentos são verificados e o processo é acompanhado por advogados especializados."
    },
    {
      question: "Quanto tempo demora o processo?",
      answer: "O processo pode ser concluído em poucos dias, dependendo da documentação. O pagamento é realizado via PIX após a assinatura dos contratos."
    },
    {
      question: "Quais documentos são necessários?",
      answer: "São necessários: sentença judicial, procuração (se aplicável), documentos pessoais e comprovante de conta bancária. Nossa equipe auxilia na preparação da documentação."
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">Precatórios</h1>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <a href="#como-funciona" className="text-gray-600 hover:text-blue-600 transition-colors">Como Funciona</a>
              <a href="#beneficios" className="text-gray-600 hover:text-blue-600 transition-colors">Benefícios</a>
              <a href="#simulador" className="text-gray-600 hover:text-blue-600 transition-colors">Simulador</a>
              <a href="#depoimentos" className="text-gray-600 hover:text-blue-600 transition-colors">Depoimentos</a>
              <a href="#faq" className="text-gray-600 hover:text-blue-600 transition-colors">FAQ</a>
            </nav>

            <div className="hidden md:flex items-center space-x-4">
              <Link to="/login">
                <Button variant="outline">Entrar</Button>
              </Link>
              <Link to="/login">
                <Button className="btn-primary">Cadastrar</Button>
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              <a href="#como-funciona" className="block px-3 py-2 text-gray-600 hover:text-blue-600">Como Funciona</a>
              <a href="#beneficios" className="block px-3 py-2 text-gray-600 hover:text-blue-600">Benefícios</a>
              <a href="#simulador" className="block px-3 py-2 text-gray-600 hover:text-blue-600">Simulador</a>
              <a href="#depoimentos" className="block px-3 py-2 text-gray-600 hover:text-blue-600">Depoimentos</a>
              <a href="#faq" className="block px-3 py-2 text-gray-600 hover:text-blue-600">FAQ</a>
              <div className="px-3 py-2 space-y-2">
                <Link to="/login" className="block">
                  <Button variant="outline" className="w-full">Entrar</Button>
                </Link>
                <Link to="/login" className="block">
                  <Button className="btn-primary w-full">Cadastrar</Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="hero-gradient text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 fade-in">
            Plataforma financeira de precatórios
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90 fade-in">
            Venda seu precatório de forma rápida e segura
          </p>
          <div className="fade-in">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold">
              Simule seu deságio agora
            </Button>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="beneficios" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Por que escolher nossa plataforma?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Oferecemos a melhor experiência em negociação de precatórios com total segurança e transparência
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="flex justify-center mb-4">
                    {benefit.icon}
                  </div>
                  <CardTitle className="text-xl font-semibold">{benefit.title}</CardTitle>
                  <CardDescription className="text-gray-600 font-medium">
                    {benefit.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-500">{benefit.detail}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section id="como-funciona" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Como funciona
            </h2>
            <p className="text-xl text-gray-600">
              Processo simples e transparente em 3 etapas
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-6">
                  <div className="bg-blue-100 rounded-full p-6">
                    {step.icon}
                  </div>
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
                {index < processSteps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2">
                    <ChevronRight className="w-6 h-6 text-gray-400" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Simulator Section */}
      <section id="simulador" className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Simulador de Deságio
            </h2>
            <p className="text-xl text-gray-600">
              Calcule rapidamente o valor que você pode receber pelo seu precatório
            </p>
          </div>

          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle className="text-center">Simule agora</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label htmlFor="valor">Valor do Precatório (R$)</Label>
                <Input
                  id="valor"
                  type="text"
                  placeholder="Ex: 100.000,00"
                  value={simulatorValue}
                  onChange={(e) => setSimulatorValue(e.target.value)}
                  className="form-input"
                />
              </div>
              <div>
                <Label htmlFor="desconto">Percentual de Deságio (%)</Label>
                <Input
                  id="desconto"
                  type="number"
                  placeholder="Ex: 25"
                  value={simulatorDiscount}
                  onChange={(e) => setSimulatorDiscount(e.target.value)}
                  className="form-input"
                />
              </div>
              <Button 
                onClick={calculateDiscount}
                className="btn-primary w-full"
                disabled={!simulatorValue || !simulatorDiscount}
              >
                Calcular Valor Líquido
              </Button>
              
              {simulatorResult && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 text-center">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Valor Estimado a Receber</h3>
                  <p className="text-3xl font-bold text-blue-600">
                    {formatCurrency(simulatorResult)}
                  </p>
                  <p className="text-sm text-gray-600 mt-2">
                    *Valor estimado. O valor final pode variar conforme negociação.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="depoimentos" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              O que nossos clientes dizem
            </h2>
            <p className="text-xl text-gray-600">
              Depoimentos reais de quem já utilizou nossa plataforma
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardContent className="pt-6">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-yellow-400">★</span>
                    ))}
                  </div>
                  <p className="text-gray-600 mb-4 italic">"{testimonial.content}"</p>
                  <div>
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Perguntas Frequentes
            </h2>
            <p className="text-xl text-gray-600">
              Tire suas dúvidas sobre precatórios e nossa plataforma
            </p>
          </div>

          <div className="space-y-6">
            {faqItems.map((item, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg">{item.question}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{item.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 hero-gradient text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Pronto para negociar seu precatório?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Cadastre-se agora e comece a negociar com segurança e transparência
          </p>
          <div className="space-x-4">
            <Link to="/login">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold">
                Cadastrar Agora
              </Button>
            </Link>
            <Link to="/marketplace">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 text-lg font-semibold">
                Ver Oportunidades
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
                <li><a href="#faq" className="hover:text-white transition-colors">FAQ</a></li>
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

export default LandingPage


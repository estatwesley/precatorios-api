import { useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  Filter, 
  Search, 
  SlidersHorizontal,
  MapPin,
  Calendar,
  DollarSign,
  TrendingUp,
  Eye,
  Heart,
  ArrowLeft
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Slider } from '@/components/ui/slider'

const Marketplace = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [filters, setFilters] = useState({
    valorMin: 0,
    valorMax: 2000000,
    entidade: 'todas',
    prazo: 'todos',
    desagioMin: 0,
    desagioMax: 50
  })

  // Dados simulados de precatórios
  const precatorios = [
    {
      id: 1,
      valor: 1200000,
      entidade: 'Governo Federal',
      dataVencimento: 'Dez 22, 2025',
      desagio: 30,
      descricao: 'Precatório federal com boa liquidez',
      status: 'Disponível',
      favorito: false
    },
    {
      id: 2,
      valor: 380000,
      entidade: 'Estado de São Paulo',
      dataVencimento: 'Ago 10, 2026',
      desagio: 25,
      descricao: 'Precatório estadual com histórico de pagamento',
      status: 'Disponível',
      favorito: true
    },
    {
      id: 3,
      valor: 180000,
      entidade: 'Estado de Minas Gerais',
      dataVencimento: 'Ago 5, 2025',
      desagio: 20,
      descricao: 'Precatório com prazo curto',
      status: 'Disponível',
      favorito: false
    },
    {
      id: 4,
      valor: 550000,
      entidade: 'Estado de São Paulo',
      dataVencimento: 'Ago 12, 2026',
      desagio: 25,
      descricao: 'Precatório estadual com boa rentabilidade',
      status: 'Disponível',
      favorito: false
    },
    {
      id: 5,
      valor: 350000,
      entidade: 'Governo Federal',
      dataVencimento: 'Ago 1, 2025',
      desagio: 30,
      descricao: 'Precatório federal de curto prazo',
      status: 'Disponível',
      favorito: false
    },
    {
      id: 6,
      valor: 450000,
      entidade: 'Município do Rio de Janeiro',
      dataVencimento: 'Ago 21, 2035',
      desagio: 25,
      descricao: 'Precatório municipal com bom retorno',
      status: 'Disponível',
      favorito: false
    },
    {
      id: 7,
      valor: 980000,
      entidade: 'Governo Federal',
      dataVencimento: 'Ago 5, 2025',
      desagio: 35,
      descricao: 'Precatório federal de alto valor',
      status: 'Disponível',
      favorito: false
    },
    {
      id: 8,
      valor: 620000,
      entidade: 'Estado de Minas Gerais',
      dataVencimento: 'Ago 4, 2025',
      desagio: 30,
      descricao: 'Precatório estadual com liquidez',
      status: 'Disponível',
      favorito: false
    },
    {
      id: 9,
      valor: 120000,
      entidade: 'Governo Federal',
      dataVencimento: 'Jan 21, 2022',
      desagio: 25,
      descricao: 'Precatório federal pequeno porte',
      status: 'Disponível',
      favorito: false
    }
  ]

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value)
  }

  const calculateNetValue = (valor, desagio) => {
    return valor * (1 - desagio / 100)
  }

  const filteredPrecatorios = precatorios.filter(precatorio => {
    const matchesSearch = precatorio.entidade.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         precatorio.descricao.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesValor = precatorio.valor >= filters.valorMin && precatorio.valor <= filters.valorMax
    const matchesEntidade = filters.entidade === 'todas' || precatorio.entidade.includes(filters.entidade)
    const matchesDesagio = precatorio.desagio >= filters.desagioMin && precatorio.desagio <= filters.desagioMax
    
    return matchesSearch && matchesValor && matchesEntidade && matchesDesagio
  })

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Link to="/" className="flex items-center text-blue-600 hover:text-blue-700 transition-colors">
                <ArrowLeft className="w-5 h-5 mr-2" />
                Voltar
              </Link>
              <h1 className="text-2xl font-bold text-gray-900">Marketplace</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Link to="/dashboard">
                <Button variant="outline">Dashboard</Button>
              </Link>
              <Link to="/login">
                <Button className="btn-primary">Entrar</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className="lg:w-80">
            <Card className="sticky top-8">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <SlidersHorizontal className="w-5 h-5 mr-2" />
                  Filtros
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Search */}
                <div>
                  <Label htmlFor="search">Buscar</Label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      id="search"
                      placeholder="Buscar por entidade..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                {/* Valor Range */}
                <div>
                  <Label>Faixa de Valor</Label>
                  <div className="mt-2">
                    <Slider
                      value={[filters.valorMin, filters.valorMax]}
                      onValueChange={([min, max]) => setFilters({...filters, valorMin: min, valorMax: max})}
                      max={2000000}
                      step={10000}
                      className="w-full"
                    />
                    <div className="flex justify-between text-sm text-gray-500 mt-1">
                      <span>{formatCurrency(filters.valorMin)}</span>
                      <span>{formatCurrency(filters.valorMax)}</span>
                    </div>
                  </div>
                </div>

                {/* Entity Type */}
                <div>
                  <Label htmlFor="entidade">Tipo de Entidade</Label>
                  <select
                    id="entidade"
                    value={filters.entidade}
                    onChange={(e) => setFilters({...filters, entidade: e.target.value})}
                    className="form-input"
                  >
                    <option value="todas">Todas</option>
                    <option value="Federal">Governo Federal</option>
                    <option value="Estado">Estadual</option>
                    <option value="Município">Municipal</option>
                  </select>
                </div>

                {/* Deadline */}
                <div>
                  <Label htmlFor="prazo">Prazo</Label>
                  <select
                    id="prazo"
                    value={filters.prazo}
                    onChange={(e) => setFilters({...filters, prazo: e.target.value})}
                    className="form-input"
                  >
                    <option value="todos">Todos</option>
                    <option value="este-ano">Este ano</option>
                    <option value="proximo-ano">Próximo ano</option>
                    <option value="longo-prazo">Longo prazo</option>
                  </select>
                </div>

                {/* Discount Rate */}
                <div>
                  <Label>Taxa de Deságio (%)</Label>
                  <div className="mt-2">
                    <Slider
                      value={[filters.desagioMin, filters.desagioMax]}
                      onValueChange={([min, max]) => setFilters({...filters, desagioMin: min, desagioMax: max})}
                      max={50}
                      step={1}
                      className="w-full"
                    />
                    <div className="flex justify-between text-sm text-gray-500 mt-1">
                      <span>{filters.desagioMin}%</span>
                      <span>{filters.desagioMax}%</span>
                    </div>
                  </div>
                </div>

                <Button 
                  onClick={() => setFilters({
                    valorMin: 0,
                    valorMax: 2000000,
                    entidade: 'todas',
                    prazo: 'todos',
                    desagioMin: 0,
                    desagioMax: 50
                  })}
                  variant="outline" 
                  className="w-full"
                >
                  Limpar Filtros
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Results Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Precatórios Disponíveis</h2>
                <p className="text-gray-600">{filteredPrecatorios.length} precatórios encontrados</p>
              </div>
              <div className="flex items-center space-x-2">
                <Label htmlFor="sort">Ordenar por:</Label>
                <select id="sort" className="form-input">
                  <option>Maior valor</option>
                  <option>Menor valor</option>
                  <option>Maior deságio</option>
                  <option>Menor deságio</option>
                  <option>Vencimento próximo</option>
                </select>
              </div>
            </div>

            {/* Precatórios Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredPrecatorios.map((precatorio) => (
                <Card key={precatorio.id} className="card-precatorio hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-xl font-bold text-blue-600">
                          {formatCurrency(precatorio.valor)}
                        </CardTitle>
                        <CardDescription className="flex items-center mt-1">
                          <MapPin className="w-4 h-4 mr-1" />
                          {precatorio.entidade}
                        </CardDescription>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        className={`p-2 ${precatorio.favorito ? 'text-red-500' : 'text-gray-400'}`}
                      >
                        <Heart className="w-4 h-4" fill={precatorio.favorito ? 'currentColor' : 'none'} />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-sm text-gray-600">
                        <Calendar className="w-4 h-4 mr-1" />
                        {precatorio.dataVencimento}
                      </div>
                      <Badge className="bg-blue-100 text-blue-800">
                        {precatorio.desagio}% off
                      </Badge>
                    </div>

                    <p className="text-sm text-gray-600">{precatorio.descricao}</p>

                    <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-green-800">Valor Líquido:</span>
                        <span className="text-lg font-bold text-green-600">
                          {formatCurrency(calculateNetValue(precatorio.valor, precatorio.desagio))}
                        </span>
                      </div>
                      <div className="flex items-center mt-1">
                        <TrendingUp className="w-4 h-4 text-green-600 mr-1" />
                        <span className="text-xs text-green-600">
                          Economia de {formatCurrency(precatorio.valor - calculateNetValue(precatorio.valor, precatorio.desagio))}
                        </span>
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm" className="flex-1">
                        <Eye className="w-4 h-4 mr-2" />
                        Ver Detalhes
                      </Button>
                      <Button className="btn-primary flex-1">
                        Fazer Proposta
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredPrecatorios.length === 0 && (
              <div className="text-center py-12">
                <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-12 h-12 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Nenhum precatório encontrado</h3>
                <p className="text-gray-600 mb-4">Tente ajustar os filtros para encontrar mais opções</p>
                <Button 
                  onClick={() => {
                    setSearchTerm('')
                    setFilters({
                      valorMin: 0,
                      valorMax: 2000000,
                      entidade: 'todas',
                      prazo: 'todos',
                      desagioMin: 0,
                      desagioMax: 50
                    })
                  }}
                  className="btn-primary"
                >
                  Limpar Filtros
                </Button>
              </div>
            )}

            {/* Pagination */}
            {filteredPrecatorios.length > 0 && (
              <div className="flex items-center justify-center mt-8 space-x-2">
                <Button variant="outline" size="sm" disabled>
                  Anterior
                </Button>
                <Button variant="outline" size="sm" className="bg-blue-600 text-white">
                  1
                </Button>
                <Button variant="outline" size="sm">
                  2
                </Button>
                <Button variant="outline" size="sm">
                  3
                </Button>
                <Button variant="outline" size="sm">
                  Próximo
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Marketplace


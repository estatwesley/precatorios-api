import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { 
  BarChart3, 
  DollarSign, 
  FileText, 
  TrendingUp, 
  Users, 
  Bell,
  Settings,
  LogOut,
  Upload,
  Eye,
  CheckCircle,
  Clock,
  AlertCircle
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'

const Dashboard = () => {
  const navigate = useNavigate()
  const [userType] = useState('cedente') // Simular tipo de usuário

  const handleLogout = () => {
    navigate('/')
  }

  // Dados simulados para cedente
  const cedenteData = {
    precatorios: 12,
    valorTotal: 8500000,
    vendidos: 5,
    valorInvestido: 8200000,
    precatoriosList: [
      {
        id: 1,
        processo: '2025-1977',
        entidade: 'Lages',
        data: '04/03/05',
        valor: 9003.00,
        status: 'Pendente',
        statusColor: 'warning'
      },
      {
        id: 2,
        processo: '2028-1978',
        entidade: 'Lages 28',
        data: '05/02/35',
        valor: 50243.06,
        status: 'Ativo',
        statusColor: 'success'
      },
      {
        id: 3,
        processo: '2023-1775',
        entidade: 'S26/38/913',
        data: '08/02/73',
        valor: 572478.3,
        status: 'Processando',
        statusColor: 'info'
      }
    ]
  }

  // Dados simulados para cessionário
  const cessionarioData = {
    investimentos: 5.6,
    valorInvestimentos: 8000000,
    vendidos: 3500000,
    retorno: 98000000,
    precatoriosList: [
      {
        id: 1,
        processo: '2001-1977',
        entidade: 'Lages',
        data: '06/02/08',
        valor: 54.00,
        status: 'Ativo',
        statusColor: 'success'
      },
      {
        id: 2,
        processo: '2073-1977',
        entidade: 'Lages 88',
        data: '08/02/35',
        valor: 428.75,
        status: 'Ativo',
        statusColor: 'success'
      },
      {
        id: 3,
        processo: '2073-1975',
        entidade: 'Lages 28',
        data: '02/38/73',
        valor: 76318,
        status: 'Ativo',
        statusColor: 'success'
      }
    ]
  }

  const currentData = userType === 'cedente' ? cedenteData : cessionarioData

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value)
  }

  const getStatusBadge = (status, color) => {
    const colorClasses = {
      success: 'badge-success',
      warning: 'badge-warning',
      danger: 'badge-danger',
      info: 'badge-info'
    }
    return <Badge className={colorClasses[color]}>{status}</Badge>
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="fixed inset-y-0 left-0 z-50 w-64 bg-gray-900 text-white">
        <div className="flex items-center justify-center h-16 bg-gray-800">
          <h1 className="text-xl font-bold">Precatórios</h1>
        </div>
        
        <nav className="mt-8">
          <div className="px-4 space-y-2">
            <a href="#" className="flex items-center px-4 py-2 text-sm font-medium bg-blue-600 rounded-lg">
              <BarChart3 className="w-5 h-5 mr-3" />
              Dashboard
            </a>
            <Link to="/marketplace" className="flex items-center px-4 py-2 text-sm font-medium text-gray-300 hover:bg-gray-700 rounded-lg">
              <FileText className="w-5 h-5 mr-3" />
              Marketplace
            </Link>
            <a href="#" className="flex items-center px-4 py-2 text-sm font-medium text-gray-300 hover:bg-gray-700 rounded-lg">
              <Users className="w-5 h-5 mr-3" />
              Negociações
            </a>
            <a href="#" className="flex items-center px-4 py-2 text-sm font-medium text-gray-300 hover:bg-gray-700 rounded-lg">
              <Bell className="w-5 h-5 mr-3" />
              Notificações
            </a>
            <a href="#" className="flex items-center px-4 py-2 text-sm font-medium text-gray-300 hover:bg-gray-700 rounded-lg">
              <Settings className="w-5 h-5 mr-3" />
              Configurações
            </a>
          </div>
        </nav>

        <div className="absolute bottom-0 w-full p-4">
          <Button 
            onClick={handleLogout}
            variant="ghost" 
            className="w-full justify-start text-gray-300 hover:bg-gray-700"
          >
            <LogOut className="w-5 h-5 mr-3" />
            Sair
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="ml-64">
        {/* Header */}
        <header className="bg-white shadow-sm border-b">
          <div className="flex items-center justify-between px-6 py-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
              <p className="text-gray-600">
                {userType === 'cedente' ? 'Painel do Cedente' : 'Painel do Cessionário'}
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm">
                <Bell className="w-4 h-4 mr-2" />
                Notificações
              </Button>
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-medium">U</span>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="p-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {userType === 'cedente' ? 'Precatórios' : 'Investimentos'}
                </CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {userType === 'cedente' ? currentData.precatorios : currentData.investimentos}
                </div>
                <p className="text-xs text-muted-foreground">
                  {userType === 'cedente' ? 'Total cadastrados' : 'Ativos'}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Valor Total</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {formatCurrency(userType === 'cedente' ? currentData.valorTotal : currentData.valorInvestimentos)}
                </div>
                <p className="text-xs text-muted-foreground">
                  {userType === 'cedente' ? 'Em precatórios' : 'Investido'}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {userType === 'cedente' ? 'Vendidos' : 'Realizados'}
                </CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {userType === 'cedente' ? currentData.vendidos : formatCurrency(currentData.vendidos)}
                </div>
                <p className="text-xs text-muted-foreground">
                  {userType === 'cedente' ? 'Transações concluídas' : 'Valor realizado'}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {userType === 'cedente' ? 'Valor Investido' : 'Retorno'}
                </CardTitle>
                <BarChart3 className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {formatCurrency(userType === 'cedente' ? currentData.valorInvestido : currentData.retorno)}
                </div>
                <p className="text-xs text-muted-foreground">
                  {userType === 'cedente' ? 'Total recebido' : 'Retorno total'}
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Performance Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Desempenho dos Investimentos</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                  <div className="text-center">
                    <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-500">Gráfico de desempenho</p>
                    <p className="text-sm text-gray-400">Dados em tempo real</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Atividade Recente</CardTitle>
                <CardDescription>Últimas transações e atualizações</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">Precatório aprovado</p>
                      <p className="text-xs text-gray-500">Processo 2025-1977 - há 2 horas</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">Nova proposta recebida</p>
                      <p className="text-xs text-gray-500">R$ 45.000,00 - há 4 horas</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">Documento pendente</p>
                      <p className="text-xs text-gray-500">Procuração necessária - há 1 dia</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Precatórios Table */}
          <Card className="mt-6">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Precatórios</CardTitle>
                  <CardDescription>
                    {userType === 'cedente' ? 'Seus precatórios cadastrados' : 'Seus investimentos ativos'}
                  </CardDescription>
                </div>
                {userType === 'cedente' && (
                  <Button className="btn-primary">
                    <Upload className="w-4 h-4 mr-2" />
                    Cadastrar Precatório
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2">Processo</th>
                      <th className="text-left py-2">Entidade</th>
                      <th className="text-left py-2">Data</th>
                      <th className="text-left py-2">Valor</th>
                      <th className="text-left py-2">Status</th>
                      <th className="text-left py-2">Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentData.precatoriosList.map((precatorio) => (
                      <tr key={precatorio.id} className="border-b hover:bg-gray-50">
                        <td className="py-3 font-medium">{precatorio.processo}</td>
                        <td className="py-3">{precatorio.entidade}</td>
                        <td className="py-3">{precatorio.data}</td>
                        <td className="py-3">{formatCurrency(precatorio.valor)}</td>
                        <td className="py-3">
                          {getStatusBadge(precatorio.status, precatorio.statusColor)}
                        </td>
                        <td className="py-3">
                          <Button variant="ghost" size="sm">
                            <Eye className="w-4 h-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  )
}

export default Dashboard


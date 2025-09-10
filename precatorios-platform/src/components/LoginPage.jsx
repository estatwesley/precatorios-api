import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Checkbox } from '@/components/ui/checkbox'

const LoginPage = () => {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [loginData, setLoginData] = useState({
    email: '',
    password: ''
  })
  const [registerData, setRegisterData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    userType: 'cedente',
    acceptTerms: false
  })

  const handleLogin = (e) => {
    e.preventDefault()
    // Simular login - em produção, fazer chamada para API
    console.log('Login:', loginData)
    // Redirecionar para dashboard
    navigate('/dashboard')
  }

  const handleRegister = (e) => {
    e.preventDefault()
    // Simular registro - em produção, fazer chamada para API
    console.log('Register:', registerData)
    // Redirecionar para dashboard
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex items-center justify-center mb-6">
          <Link to="/" className="flex items-center text-blue-600 hover:text-blue-700 transition-colors">
            <ArrowLeft className="w-5 h-5 mr-2" />
            Voltar ao início
          </Link>
        </div>
        <h2 className="text-center text-3xl font-bold text-gray-900">
          Acesse sua conta
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          Entre ou cadastre-se para começar a negociar precatórios
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <Card>
          <CardContent className="p-6">
            <Tabs defaultValue="login" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="login">Entrar</TabsTrigger>
                <TabsTrigger value="register">Cadastrar</TabsTrigger>
              </TabsList>

              {/* Login Tab */}
              <TabsContent value="login" className="space-y-4">
                <div className="text-center">
                  <h3 className="text-lg font-semibold text-gray-900">Bem-vindo de volta</h3>
                  <p className="text-sm text-gray-600">Entre com suas credenciais</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <Label htmlFor="login-email">E-mail</Label>
                    <Input
                      id="login-email"
                      type="email"
                      placeholder="seu@email.com"
                      value={loginData.email}
                      onChange={(e) => setLoginData({...loginData, email: e.target.value})}
                      className="form-input"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="login-password">Senha</Label>
                    <div className="relative">
                      <Input
                        id="login-password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Sua senha"
                        value={loginData.password}
                        onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                        className="form-input pr-10"
                        required
                      />
                      <button
                        type="button"
                        className="absolute inset-y-0 right-0 pr-3 flex items-center"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? (
                          <EyeOff className="h-5 w-5 text-gray-400" />
                        ) : (
                          <Eye className="h-5 w-5 text-gray-400" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Checkbox id="remember" />
                      <Label htmlFor="remember" className="ml-2 text-sm">
                        Lembrar de mim
                      </Label>
                    </div>
                    <a href="#" className="text-sm text-blue-600 hover:text-blue-700">
                      Esqueceu a senha?
                    </a>
                  </div>

                  <Button type="submit" className="btn-primary w-full">
                    Entrar
                  </Button>
                </form>
              </TabsContent>

              {/* Register Tab */}
              <TabsContent value="register" className="space-y-4">
                <div className="text-center">
                  <h3 className="text-lg font-semibold text-gray-900">Criar conta</h3>
                  <p className="text-sm text-gray-600">Preencha os dados para se cadastrar</p>
                </div>

                <form onSubmit={handleRegister} className="space-y-4">
                  <div>
                    <Label htmlFor="register-name">Nome completo</Label>
                    <Input
                      id="register-name"
                      type="text"
                      placeholder="Seu nome completo"
                      value={registerData.name}
                      onChange={(e) => setRegisterData({...registerData, name: e.target.value})}
                      className="form-input"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="register-email">E-mail</Label>
                    <Input
                      id="register-email"
                      type="email"
                      placeholder="seu@email.com"
                      value={registerData.email}
                      onChange={(e) => setRegisterData({...registerData, email: e.target.value})}
                      className="form-input"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="user-type">Tipo de usuário</Label>
                    <select
                      id="user-type"
                      value={registerData.userType}
                      onChange={(e) => setRegisterData({...registerData, userType: e.target.value})}
                      className="form-input"
                      required
                    >
                      <option value="cedente">Cedente (Vender precatório)</option>
                      <option value="cessionario">Cessionário (Investir em precatórios)</option>
                    </select>
                  </div>

                  <div>
                    <Label htmlFor="register-password">Senha</Label>
                    <div className="relative">
                      <Input
                        id="register-password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Crie uma senha"
                        value={registerData.password}
                        onChange={(e) => setRegisterData({...registerData, password: e.target.value})}
                        className="form-input pr-10"
                        required
                      />
                      <button
                        type="button"
                        className="absolute inset-y-0 right-0 pr-3 flex items-center"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? (
                          <EyeOff className="h-5 w-5 text-gray-400" />
                        ) : (
                          <Eye className="h-5 w-5 text-gray-400" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="confirm-password">Confirmar senha</Label>
                    <Input
                      id="confirm-password"
                      type="password"
                      placeholder="Confirme sua senha"
                      value={registerData.confirmPassword}
                      onChange={(e) => setRegisterData({...registerData, confirmPassword: e.target.value})}
                      className="form-input"
                      required
                    />
                  </div>

                  <div className="flex items-start space-x-2">
                    <Checkbox
                      id="accept-terms"
                      checked={registerData.acceptTerms}
                      onCheckedChange={(checked) => setRegisterData({...registerData, acceptTerms: checked})}
                    />
                    <Label htmlFor="accept-terms" className="text-sm leading-5">
                      Aceito os{' '}
                      <a href="#" className="text-blue-600 hover:text-blue-700">
                        Termos de Uso
                      </a>{' '}
                      e a{' '}
                      <a href="#" className="text-blue-600 hover:text-blue-700">
                        Política de Privacidade
                      </a>
                    </Label>
                  </div>

                  <Button 
                    type="submit" 
                    className="btn-primary w-full"
                    disabled={!registerData.acceptTerms}
                  >
                    Criar conta
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Additional Info */}
        <div className="mt-6">
          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="p-4">
              <h4 className="font-semibold text-blue-900 mb-2">Por que se cadastrar?</h4>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Acesso ao marketplace de precatórios</li>
                <li>• Simulador avançado de deságio</li>
                <li>• Acompanhamento em tempo real</li>
                <li>• Suporte especializado</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Security Info */}
        <div className="mt-4 text-center">
          <p className="text-xs text-gray-500">
            Seus dados estão protegidos com criptografia de ponta a ponta
          </p>
        </div>
      </div>
    </div>
  )
}

export default LoginPage


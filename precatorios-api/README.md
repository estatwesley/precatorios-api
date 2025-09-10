# Plataforma de Precatórios

Uma plataforma web moderna, responsiva e segura para compra e venda de precatórios, desenvolvida com React + Flask.

## 🚀 Características

- **Frontend Moderno**: Interface React com design responsivo e componentes reutilizáveis
- **Backend Robusto**: API REST em Flask com autenticação JWT
- **Segurança**: Criptografia de senhas, validação de dados e CORS configurado
- **Marketplace**: Sistema completo de listagem e filtros de precatórios
- **Simulador**: Calculadora de deságio em tempo real
- **Dashboard**: Painel administrativo para usuários e investidores
- **Documentação**: API totalmente documentada

## 🛠️ Tecnologias Utilizadas

### Frontend
- **React 18** - Biblioteca para interfaces de usuário
- **Vite** - Build tool e dev server
- **Tailwind CSS** - Framework CSS utilitário
- **Lucide React** - Ícones modernos
- **React Router** - Roteamento SPA

### Backend
- **Flask 3.1.1** - Framework web Python
- **SQLAlchemy** - ORM para banco de dados
- **Flask-CORS** - Suporte a CORS
- **PyJWT** - Autenticação JWT
- **SQLite/PostgreSQL** - Banco de dados

## 📋 Pré-requisitos

- Python 3.11+
- Node.js 18+
- pnpm (recomendado) ou npm

## 🔧 Instalação e Configuração

### 1. Clone o repositório
```bash
git clone <url-do-repositorio>
cd precatorios-platform
```

### 2. Configuração do Backend

```bash
# Navegar para o diretório da API
cd precatorios-api

# Criar e ativar ambiente virtual
python -m venv venv
source venv/bin/activate  # Linux/Mac
# ou
venv\Scripts\activate     # Windows

# Instalar dependências
pip install -r requirements.txt

# Configurar variáveis de ambiente (opcional)
export JWT_SECRET="sua-chave-secreta-super-segura"
export FLASK_ENV="development"
```

### 3. Configuração do Frontend

```bash
# Navegar para o diretório do frontend
cd ../precatorios-platform

# Instalar dependências
pnpm install
# ou
npm install
```

## 🚀 Executando a Aplicação

### Desenvolvimento (Frontend e Backend Separados)

**Terminal 1 - Backend:**
```bash
cd precatorios-api
source venv/bin/activate
python src/main.py
```
O backend estará disponível em: `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd precatorios-platform
pnpm run dev
```
O frontend estará disponível em: `http://localhost:5173`

### Produção (Full-Stack Integrado)

```bash
# 1. Build do frontend
cd precatorios-platform
pnpm run build

# 2. Copiar build para o Flask
cp -r dist/* ../precatorios-api/src/static/

# 3. Executar aplicação integrada
cd ../precatorios-api
source venv/bin/activate
python src/main.py
```
A aplicação completa estará disponível em: `http://localhost:5000`

## 📁 Estrutura do Projeto

```
precatorios-platform/
├── precatorios-api/              # Backend Flask
│   ├── src/
│   │   ├── models/              # Modelos de dados
│   │   │   ├── user.py         # Modelo de usuário
│   │   │   └── precatorio.py   # Modelo de precatório
│   │   ├── routes/             # Rotas da API
│   │   │   ├── auth.py         # Autenticação
│   │   │   ├── user.py         # Usuários
│   │   │   └── precatorio.py   # Precatórios
│   │   ├── static/             # Arquivos estáticos (build do React)
│   │   ├── database/           # Banco de dados SQLite
│   │   └── main.py             # Aplicação principal
│   ├── venv/                   # Ambiente virtual Python
│   ├── requirements.txt        # Dependências Python
│   ├── API_DOCUMENTATION.md    # Documentação da API
│   └── README.md              # Este arquivo
│
└── precatorios-platform/        # Frontend React
    ├── src/
    │   ├── components/         # Componentes React
    │   │   ├── ui/            # Componentes de UI
    │   │   ├── LandingPage.jsx
    │   │   ├── LoginPage.jsx
    │   │   ├── Dashboard.jsx
    │   │   └── Marketplace.jsx
    │   ├── assets/            # Assets estáticos
    │   ├── App.jsx            # Componente principal
    │   └── main.jsx           # Ponto de entrada
    ├── public/                # Arquivos públicos
    ├── dist/                  # Build de produção
    └── package.json           # Dependências Node.js
```

## 🔐 Autenticação

A aplicação utiliza JWT (JSON Web Tokens) para autenticação. Os tokens são válidos por 7 dias.

### Usuários de Teste

A aplicação cria automaticamente usuários de exemplo:

**Cedente:**
- Email: `maria@email.com`
- Senha: `123456`

**Investidor:**
- Email: `joao@email.com`
- Senha: `123456`

**Administrador:**
- Email: `admin@precatorios.com`
- Senha: `admin123`

## 📊 Funcionalidades

### Para Cedentes (Vendedores)
- Cadastro de precatórios
- Upload de documentos
- Acompanhamento de propostas
- Dashboard com estatísticas
- Simulador de deságio

### Para Cessionários (Investidores)
- Marketplace de precatórios
- Filtros avançados
- Sistema de propostas
- Dashboard de investimentos
- Análise de rentabilidade

### Para Administradores
- Gestão de usuários
- Aprovação de precatórios
- Relatórios e estatísticas
- Configurações da plataforma

## 🌐 API Endpoints

### Autenticação
- `POST /api/auth/register` - Registrar usuário
- `POST /api/auth/login` - Fazer login
- `GET /api/auth/me` - Dados do usuário logado
- `POST /api/auth/refresh` - Renovar token

### Precatórios
- `GET /api/precatorios` - Listar precatórios
- `GET /api/precatorios/{id}` - Detalhes do precatório
- `POST /api/precatorios` - Criar precatório
- `PUT /api/precatorios/{id}` - Atualizar precatório

### Propostas
- `GET /api/precatorios/{id}/propostas` - Listar propostas
- `POST /api/precatorios/{id}/propostas` - Criar proposta

### Utilitários
- `POST /api/simulador` - Simular deságio
- `GET /api/estatisticas` - Estatísticas da plataforma

Consulte `API_DOCUMENTATION.md` para documentação completa da API.

## 🎨 Design System

### Cores
- **Primária**: Azul (#3B82F6)
- **Secundária**: Cinza (#6B7280)
- **Sucesso**: Verde (#10B981)
- **Aviso**: Amarelo (#F59E0B)
- **Erro**: Vermelho (#EF4444)

### Tipografia
- **Fonte Principal**: Inter
- **Títulos**: 24px - 48px, font-weight: 700
- **Subtítulos**: 18px - 24px, font-weight: 600
- **Corpo**: 16px - 20px, font-weight: 400

## 🔒 Segurança

- Senhas criptografadas com bcrypt
- Tokens JWT com expiração
- Validação de dados de entrada
- CORS configurado adequadamente
- Sanitização de dados do usuário
- Rate limiting (recomendado para produção)

## 📱 Responsividade

A aplicação é totalmente responsiva e funciona em:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## 🚀 Deploy

### Opções de Deploy

1. **Heroku**
2. **Railway**
3. **Render**
4. **DigitalOcean App Platform**
5. **AWS/GCP/Azure**

### Configurações de Produção

```bash
# Variáveis de ambiente recomendadas
export FLASK_ENV="production"
export JWT_SECRET="chave-super-secreta-de-producao"
export DATABASE_URL="postgresql://user:pass@host:port/db"
export CORS_ORIGINS="https://seudominio.com"
```

## 🧪 Testes

```bash
# Executar testes do backend
cd precatorios-api
python -m pytest

# Executar testes do frontend
cd precatorios-platform
pnpm test
```

## 📈 Monitoramento

Para produção, recomenda-se implementar:
- Logging estruturado
- Métricas de performance
- Monitoramento de erros (Sentry)
- Health checks
- Backup automático do banco

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 📞 Suporte

Para suporte técnico ou dúvidas:
- Email: suporte@precatorios.com
- Documentação: `API_DOCUMENTATION.md`
- Issues: GitHub Issues

## 🔄 Changelog

### v1.0.0 (2024-01-01)
- Lançamento inicial da plataforma
- Sistema completo de autenticação
- Marketplace de precatórios
- Dashboard para usuários
- API REST completa
- Interface responsiva

---

**Desenvolvido com ❤️ para democratizar o acesso ao mercado de precatórios**


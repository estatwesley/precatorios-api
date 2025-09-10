# API de Precatórios - Documentação

## Visão Geral

Esta API REST fornece funcionalidades completas para uma plataforma de compra e venda de precatórios, incluindo autenticação, gerenciamento de usuários, precatórios, propostas e estatísticas.

**Base URL:** `http://localhost:5000/api`

## Autenticação

A API utiliza autenticação JWT (JSON Web Tokens). Para acessar endpoints protegidos, inclua o token no header:

```
Authorization: Bearer <seu-token-jwt>
```

### Endpoints de Autenticação

#### POST /api/auth/register
Registra um novo usuário na plataforma.

**Request Body:**
```json
{
  "nome_completo": "João Silva Santos",
  "email": "joao@email.com",
  "senha": "senha123",
  "tipo_usuario": "cedente", // ou "cessionario"
  "cpf_cnpj": "123.456.789-00",
  "telefone": "(11) 99999-9999",
  "endereco": "Rua das Flores, 123 - São Paulo/SP"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": 1,
      "nome_completo": "João Silva Santos",
      "email": "joao@email.com",
      "tipo_usuario": "cedente",
      "telefone": "(11) 99999-9999",
      "ativo": true,
      "verificado": false,
      "created_at": "2024-01-01T10:00:00",
      "updated_at": "2024-01-01T10:00:00",
      "ultimo_login": null
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  },
  "message": "Usuário registrado com sucesso"
}
```

#### POST /api/auth/login
Autentica um usuário existente.

**Request Body:**
```json
{
  "email": "joao@email.com",
  "senha": "senha123"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": 1,
      "nome_completo": "João Silva Santos",
      "email": "joao@email.com",
      "tipo_usuario": "cedente",
      "telefone": "(11) 99999-9999",
      "ativo": true,
      "verificado": false,
      "created_at": "2024-01-01T10:00:00",
      "updated_at": "2024-01-01T10:00:00",
      "ultimo_login": "2024-01-01T10:30:00"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  },
  "message": "Login realizado com sucesso"
}
```

#### GET /api/auth/me
Obtém informações do usuário autenticado.

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "nome_completo": "João Silva Santos",
    "email": "joao@email.com",
    "tipo_usuario": "cedente",
    "cpf_cnpj": "123.456.789-00",
    "telefone": "(11) 99999-9999",
    "endereco": "Rua das Flores, 123 - São Paulo/SP",
    "ativo": true,
    "verificado": false,
    "created_at": "2024-01-01T10:00:00",
    "updated_at": "2024-01-01T10:00:00",
    "ultimo_login": "2024-01-01T10:30:00"
  }
}
```

## Precatórios

### GET /api/precatorios
Lista precatórios disponíveis no marketplace com filtros e paginação.

**Query Parameters:**
- `tipo_entidade` (string): federal, estadual, municipal
- `valor_min` (float): Valor mínimo do precatório
- `valor_max` (float): Valor máximo do precatório
- `desagio_min` (float): Percentual mínimo de deságio
- `desagio_max` (float): Percentual máximo de deságio
- `status` (string): pendente, ativo, vendido, processando, cancelado
- `busca` (string): Busca por entidade ou processo
- `page` (int): Página (padrão: 1)
- `per_page` (int): Itens por página (padrão: 10)
- `ordenacao` (string): valor_asc, valor_desc, desagio_asc, desagio_desc, vencimento

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "processo": "2025-1977",
      "valor_original": 1200000.0,
      "valor_atualizado": 1200000.0,
      "entidade_devedora": "Governo Federal",
      "tipo_entidade": "federal",
      "data_sentenca": "2023-03-15",
      "data_vencimento": "2025-12-22",
      "percentual_desagio": 30.0,
      "status": "ativo",
      "descricao": "Precatório federal com boa liquidez",
      "cedente_id": 1,
      "cessionario_id": null,
      "created_at": "2024-01-01T10:00:00",
      "updated_at": "2024-01-01T10:00:00",
      "valor_liquido": 840000.0
    }
  ],
  "pagination": {
    "page": 1,
    "per_page": 10,
    "total": 5,
    "pages": 1,
    "has_next": false,
    "has_prev": false
  }
}
```

### GET /api/precatorios/{id}
Obtém detalhes de um precatório específico.

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "processo": "2025-1977",
    "valor_original": 1200000.0,
    "valor_atualizado": 1200000.0,
    "entidade_devedora": "Governo Federal",
    "tipo_entidade": "federal",
    "data_sentenca": "2023-03-15",
    "data_vencimento": "2025-12-22",
    "percentual_desagio": 30.0,
    "status": "ativo",
    "descricao": "Precatório federal com boa liquidez",
    "cedente_id": 1,
    "cessionario_id": null,
    "created_at": "2024-01-01T10:00:00",
    "updated_at": "2024-01-01T10:00:00",
    "valor_liquido": 840000.0,
    "cedente": {
      "id": 1,
      "nome_completo": "João Silva Santos",
      "email": "joao@email.com",
      "tipo_usuario": "cedente"
    },
    "documentos": [],
    "propostas_count": 0
  }
}
```

### POST /api/precatorios
Cria um novo precatório.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "processo": "2025-1978",
  "valor_original": 500000.0,
  "valor_atualizado": 520000.0,
  "entidade_devedora": "Estado de São Paulo",
  "tipo_entidade": "estadual",
  "data_sentenca": "2023-06-15",
  "data_vencimento": "2026-06-15",
  "percentual_desagio": 25.0,
  "descricao": "Precatório estadual com boa rentabilidade",
  "cedente_id": 1
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 2,
    "processo": "2025-1978",
    "valor_original": 500000.0,
    "valor_atualizado": 520000.0,
    "entidade_devedora": "Estado de São Paulo",
    "tipo_entidade": "estadual",
    "data_sentenca": "2023-06-15",
    "data_vencimento": "2026-06-15",
    "percentual_desagio": 25.0,
    "status": "pendente",
    "descricao": "Precatório estadual com boa rentabilidade",
    "cedente_id": 1,
    "cessionario_id": null,
    "created_at": "2024-01-01T11:00:00",
    "updated_at": "2024-01-01T11:00:00",
    "valor_liquido": 390000.0
  },
  "message": "Precatório criado com sucesso"
}
```

### PUT /api/precatorios/{id}
Atualiza um precatório existente.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "valor_atualizado": 525000.0,
  "percentual_desagio": 28.0,
  "descricao": "Precatório estadual com excelente rentabilidade",
  "status": "ativo"
}
```

## Propostas

### GET /api/precatorios/{id}/propostas
Lista propostas para um precatório específico.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "precatorio_id": 1,
      "investidor_id": 2,
      "valor_proposta": 850000.0,
      "percentual_desagio": 29.2,
      "status": "pendente",
      "observacoes": "Proposta competitiva para pagamento rápido",
      "data_expiracao": "2024-01-15T23:59:59",
      "created_at": "2024-01-01T12:00:00",
      "updated_at": "2024-01-01T12:00:00"
    }
  ]
}
```

### POST /api/precatorios/{id}/propostas
Cria uma proposta para um precatório.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "investidor_id": 2,
  "valor_proposta": 850000.0,
  "percentual_desagio": 29.2,
  "observacoes": "Proposta competitiva para pagamento rápido",
  "data_expiracao": "2024-01-15 23:59:59"
}
```

## Simulador

### POST /api/simulador
Simula o valor líquido de um precatório com deságio.

**Request Body:**
```json
{
  "valor_precatorio": 1000000.0,
  "percentual_desagio": 25.0
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "valor_original": 1000000.0,
    "percentual_desagio": 25.0,
    "valor_desagio": 250000.0,
    "valor_liquido": 750000.0,
    "economia": 250000.0
  }
}
```

## Estatísticas

### GET /api/estatisticas
Obtém estatísticas gerais da plataforma.

**Response:**
```json
{
  "success": true,
  "data": {
    "total_precatorios": 5,
    "precatorios_ativos": 4,
    "precatorios_vendidos": 1,
    "valor_total": 3500000.0,
    "valor_transacionado": 800000.0,
    "total_usuarios": 10
  }
}
```

## Códigos de Status HTTP

- `200 OK`: Requisição bem-sucedida
- `201 Created`: Recurso criado com sucesso
- `400 Bad Request`: Dados inválidos na requisição
- `401 Unauthorized`: Token inválido ou ausente
- `404 Not Found`: Recurso não encontrado
- `500 Internal Server Error`: Erro interno do servidor

## Tipos de Usuário

- `cedente`: Usuário que possui precatórios para vender
- `cessionario`: Investidor que compra precatórios
- `admin`: Administrador da plataforma

## Status de Precatórios

- `pendente`: Precatório cadastrado, aguardando aprovação
- `ativo`: Precatório disponível no marketplace
- `vendido`: Precatório já foi vendido
- `processando`: Precatório em processo de venda
- `cancelado`: Precatório cancelado

## Tipos de Entidade

- `federal`: Governo Federal
- `estadual`: Governos Estaduais
- `municipal`: Prefeituras Municipais

## Exemplos de Uso

### Fluxo Completo de Cadastro e Venda

1. **Registrar usuário cedente:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "nome_completo": "Maria Silva",
    "email": "maria@email.com",
    "senha": "senha123",
    "tipo_usuario": "cedente",
    "cpf_cnpj": "123.456.789-00",
    "telefone": "(11) 99999-9999"
  }'
```

2. **Fazer login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "maria@email.com",
    "senha": "senha123"
  }'
```

3. **Cadastrar precatório:**
```bash
curl -X POST http://localhost:5000/api/precatorios \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "processo": "2025-2000",
    "valor_original": 800000.0,
    "valor_atualizado": 820000.0,
    "entidade_devedora": "Prefeitura de São Paulo",
    "tipo_entidade": "municipal",
    "data_sentenca": "2023-08-15",
    "data_vencimento": "2026-08-15",
    "percentual_desagio": 22.0,
    "descricao": "Precatório municipal com bom histórico",
    "cedente_id": 1
  }'
```

4. **Listar precatórios disponíveis:**
```bash
curl -X GET "http://localhost:5000/api/precatorios?status=ativo&ordenacao=valor_desc"
```

5. **Simular deságio:**
```bash
curl -X POST http://localhost:5000/api/simulador \
  -H "Content-Type: application/json" \
  -d '{
    "valor_precatorio": 820000.0,
    "percentual_desagio": 22.0
  }'
```

## Considerações de Segurança

- Todos os endpoints de modificação de dados requerem autenticação
- Senhas são armazenadas com hash seguro (bcrypt)
- Tokens JWT têm validade de 7 dias
- Validação rigorosa de dados de entrada
- CORS configurado para permitir requisições do frontend

## Ambiente de Desenvolvimento

- **Framework:** Flask 3.1.1
- **Banco de Dados:** SQLite (desenvolvimento) / PostgreSQL (produção)
- **ORM:** SQLAlchemy
- **Autenticação:** JWT (PyJWT)
- **CORS:** Flask-CORS
- **Python:** 3.11+


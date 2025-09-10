from flask import Blueprint, request, jsonify
from src.models.user import db, User, TipoUsuario
from datetime import datetime, timedelta
import jwt
import os

auth_bp = Blueprint('auth', __name__)

# Chave secreta para JWT (em produção, usar variável de ambiente)
JWT_SECRET = os.environ.get('JWT_SECRET', 'sua-chave-secreta-super-segura')
JWT_ALGORITHM = 'HS256'

def generate_token(user_id):
    """Gera um token JWT para o usuário"""
    payload = {
        'user_id': user_id,
        'exp': datetime.utcnow() + timedelta(days=7),  # Token válido por 7 dias
        'iat': datetime.utcnow()
    }
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)

def verify_token(token):
    """Verifica e decodifica um token JWT"""
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
        return payload['user_id']
    except jwt.ExpiredSignatureError:
        return None
    except jwt.InvalidTokenError:
        return None

@auth_bp.route('/register', methods=['POST'])
def register():
    """Registra um novo usuário"""
    try:
        data = request.get_json()
        
        # Validações básicas
        required_fields = ['nome_completo', 'email', 'senha', 'tipo_usuario']
        for field in required_fields:
            if field not in data:
                return jsonify({'success': False, 'error': f'Campo {field} é obrigatório'}), 400
        
        # Verificar se o email já existe
        if User.query.filter_by(email=data['email']).first():
            return jsonify({'success': False, 'error': 'Email já cadastrado'}), 400
        
        # Verificar se o CPF/CNPJ já existe (se fornecido)
        if data.get('cpf_cnpj'):
            if User.query.filter_by(cpf_cnpj=data['cpf_cnpj']).first():
                return jsonify({'success': False, 'error': 'CPF/CNPJ já cadastrado'}), 400
        
        # Criar o usuário
        user = User(
            nome_completo=data['nome_completo'],
            email=data['email'],
            tipo_usuario=TipoUsuario(data['tipo_usuario']),
            cpf_cnpj=data.get('cpf_cnpj'),
            telefone=data.get('telefone'),
            endereco=data.get('endereco')
        )
        user.set_password(data['senha'])
        
        db.session.add(user)
        db.session.commit()
        
        # Gerar token
        token = generate_token(user.id)
        
        return jsonify({
            'success': True,
            'data': {
                'user': user.to_dict(),
                'token': token
            },
            'message': 'Usuário registrado com sucesso'
        }), 201
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'success': False, 'error': str(e)}), 500

@auth_bp.route('/login', methods=['POST'])
def login():
    """Autentica um usuário"""
    try:
        data = request.get_json()
        
        if 'email' not in data or 'senha' not in data:
            return jsonify({'success': False, 'error': 'Email e senha são obrigatórios'}), 400
        
        # Buscar o usuário
        user = User.query.filter_by(email=data['email']).first()
        
        if not user or not user.check_password(data['senha']):
            return jsonify({'success': False, 'error': 'Email ou senha inválidos'}), 401
        
        if not user.ativo:
            return jsonify({'success': False, 'error': 'Conta desativada'}), 401
        
        # Atualizar último login
        user.ultimo_login = datetime.utcnow()
        db.session.commit()
        
        # Gerar token
        token = generate_token(user.id)
        
        return jsonify({
            'success': True,
            'data': {
                'user': user.to_dict(),
                'token': token
            },
            'message': 'Login realizado com sucesso'
        })
        
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@auth_bp.route('/me', methods=['GET'])
def get_current_user():
    """Obtém informações do usuário autenticado"""
    try:
        # Obter token do header Authorization
        auth_header = request.headers.get('Authorization')
        if not auth_header or not auth_header.startswith('Bearer '):
            return jsonify({'success': False, 'error': 'Token não fornecido'}), 401
        
        token = auth_header.split(' ')[1]
        user_id = verify_token(token)
        
        if not user_id:
            return jsonify({'success': False, 'error': 'Token inválido ou expirado'}), 401
        
        user = User.query.get(user_id)
        if not user:
            return jsonify({'success': False, 'error': 'Usuário não encontrado'}), 404
        
        return jsonify({
            'success': True,
            'data': user.to_dict(include_sensitive=True)
        })
        
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@auth_bp.route('/refresh', methods=['POST'])
def refresh_token():
    """Renova o token de autenticação"""
    try:
        auth_header = request.headers.get('Authorization')
        if not auth_header or not auth_header.startswith('Bearer '):
            return jsonify({'success': False, 'error': 'Token não fornecido'}), 401
        
        token = auth_header.split(' ')[1]
        user_id = verify_token(token)
        
        if not user_id:
            return jsonify({'success': False, 'error': 'Token inválido ou expirado'}), 401
        
        user = User.query.get(user_id)
        if not user or not user.ativo:
            return jsonify({'success': False, 'error': 'Usuário inválido'}), 401
        
        # Gerar novo token
        new_token = generate_token(user.id)
        
        return jsonify({
            'success': True,
            'data': {
                'token': new_token
            },
            'message': 'Token renovado com sucesso'
        })
        
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@auth_bp.route('/change-password', methods=['POST'])
def change_password():
    """Altera a senha do usuário"""
    try:
        # Verificar autenticação
        auth_header = request.headers.get('Authorization')
        if not auth_header or not auth_header.startswith('Bearer '):
            return jsonify({'success': False, 'error': 'Token não fornecido'}), 401
        
        token = auth_header.split(' ')[1]
        user_id = verify_token(token)
        
        if not user_id:
            return jsonify({'success': False, 'error': 'Token inválido ou expirado'}), 401
        
        user = User.query.get(user_id)
        if not user:
            return jsonify({'success': False, 'error': 'Usuário não encontrado'}), 404
        
        data = request.get_json()
        if 'senha_atual' not in data or 'nova_senha' not in data:
            return jsonify({'success': False, 'error': 'Senha atual e nova senha são obrigatórias'}), 400
        
        # Verificar senha atual
        if not user.check_password(data['senha_atual']):
            return jsonify({'success': False, 'error': 'Senha atual incorreta'}), 400
        
        # Alterar senha
        user.set_password(data['nova_senha'])
        user.updated_at = datetime.utcnow()
        db.session.commit()
        
        return jsonify({
            'success': True,
            'message': 'Senha alterada com sucesso'
        })
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'success': False, 'error': str(e)}), 500

@auth_bp.route('/forgot-password', methods=['POST'])
def forgot_password():
    """Solicita recuperação de senha (simulado)"""
    try:
        data = request.get_json()
        
        if 'email' not in data:
            return jsonify({'success': False, 'error': 'Email é obrigatório'}), 400
        
        user = User.query.filter_by(email=data['email']).first()
        
        # Por segurança, sempre retornar sucesso mesmo se o email não existir
        return jsonify({
            'success': True,
            'message': 'Se o email estiver cadastrado, você receberá instruções para recuperar sua senha'
        })
        
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500


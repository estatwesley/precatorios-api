from flask import Blueprint, request, jsonify
from src.models.user import db, User
from src.models.precatorio import Precatorio, DocumentoPrecatorio, Proposta, StatusPrecatorio, TipoEntidade
from datetime import datetime, date
from decimal import Decimal
import os

precatorio_bp = Blueprint('precatorio', __name__)

@precatorio_bp.route('/precatorios', methods=['GET'])
def listar_precatorios():
    """Lista todos os precatórios disponíveis no marketplace"""
    try:
        # Parâmetros de filtro
        tipo_entidade = request.args.get('tipo_entidade')
        valor_min = request.args.get('valor_min', type=float)
        valor_max = request.args.get('valor_max', type=float)
        desagio_min = request.args.get('desagio_min', type=float)
        desagio_max = request.args.get('desagio_max', type=float)
        status = request.args.get('status', 'ativo')
        busca = request.args.get('busca')
        
        # Parâmetros de paginação
        page = request.args.get('page', 1, type=int)
        per_page = request.args.get('per_page', 10, type=int)
        
        # Query base
        query = Precatorio.query
        
        # Aplicar filtros
        if status:
            query = query.filter(Precatorio.status == StatusPrecatorio(status))
        
        if tipo_entidade:
            query = query.filter(Precatorio.tipo_entidade == TipoEntidade(tipo_entidade))
        
        if valor_min:
            query = query.filter(Precatorio.valor_atualizado >= valor_min)
        
        if valor_max:
            query = query.filter(Precatorio.valor_atualizado <= valor_max)
        
        if desagio_min:
            query = query.filter(Precatorio.percentual_desagio >= desagio_min)
        
        if desagio_max:
            query = query.filter(Precatorio.percentual_desagio <= desagio_max)
        
        if busca:
            query = query.filter(
                db.or_(
                    Precatorio.entidade_devedora.ilike(f'%{busca}%'),
                    Precatorio.processo.ilike(f'%{busca}%')
                )
            )
        
        # Ordenação
        ordenacao = request.args.get('ordenacao', 'valor_desc')
        if ordenacao == 'valor_asc':
            query = query.order_by(Precatorio.valor_atualizado.asc())
        elif ordenacao == 'valor_desc':
            query = query.order_by(Precatorio.valor_atualizado.desc())
        elif ordenacao == 'desagio_asc':
            query = query.order_by(Precatorio.percentual_desagio.asc())
        elif ordenacao == 'desagio_desc':
            query = query.order_by(Precatorio.percentual_desagio.desc())
        elif ordenacao == 'vencimento':
            query = query.order_by(Precatorio.data_vencimento.asc())
        
        # Paginação
        precatorios = query.paginate(
            page=page, 
            per_page=per_page, 
            error_out=False
        )
        
        return jsonify({
            'success': True,
            'data': [p.to_dict() for p in precatorios.items],
            'pagination': {
                'page': page,
                'per_page': per_page,
                'total': precatorios.total,
                'pages': precatorios.pages,
                'has_next': precatorios.has_next,
                'has_prev': precatorios.has_prev
            }
        })
        
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@precatorio_bp.route('/precatorios/<int:precatorio_id>', methods=['GET'])
def obter_precatorio(precatorio_id):
    """Obtém detalhes de um precatório específico"""
    try:
        precatorio = Precatorio.query.get_or_404(precatorio_id)
        
        # Incluir informações do cedente (sem dados sensíveis)
        data = precatorio.to_dict()
        data['cedente'] = precatorio.cedente.to_dict() if precatorio.cedente else None
        data['documentos'] = [doc.to_dict() for doc in precatorio.documentos]
        data['propostas_count'] = len(precatorio.propostas)
        
        return jsonify({
            'success': True,
            'data': data
        })
        
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@precatorio_bp.route('/precatorios', methods=['POST'])
def criar_precatorio():
    """Cria um novo precatório"""
    try:
        data = request.get_json()
        
        # Validações básicas
        required_fields = ['processo', 'valor_original', 'valor_atualizado', 
                          'entidade_devedora', 'tipo_entidade', 'data_sentenca', 'cedente_id']
        
        for field in required_fields:
            if field not in data:
                return jsonify({'success': False, 'error': f'Campo {field} é obrigatório'}), 400
        
        # Verificar se o processo já existe
        if Precatorio.query.filter_by(processo=data['processo']).first():
            return jsonify({'success': False, 'error': 'Processo já cadastrado'}), 400
        
        # Criar o precatório
        precatorio = Precatorio(
            processo=data['processo'],
            valor_original=Decimal(str(data['valor_original'])),
            valor_atualizado=Decimal(str(data['valor_atualizado'])),
            entidade_devedora=data['entidade_devedora'],
            tipo_entidade=TipoEntidade(data['tipo_entidade']),
            data_sentenca=datetime.strptime(data['data_sentenca'], '%Y-%m-%d').date(),
            data_vencimento=datetime.strptime(data['data_vencimento'], '%Y-%m-%d').date() if data.get('data_vencimento') else None,
            percentual_desagio=Decimal(str(data['percentual_desagio'])) if data.get('percentual_desagio') else None,
            descricao=data.get('descricao'),
            cedente_id=data['cedente_id'],
            status=StatusPrecatorio.PENDENTE
        )
        
        db.session.add(precatorio)
        db.session.commit()
        
        return jsonify({
            'success': True,
            'data': precatorio.to_dict(),
            'message': 'Precatório criado com sucesso'
        }), 201
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'success': False, 'error': str(e)}), 500

@precatorio_bp.route('/precatorios/<int:precatorio_id>', methods=['PUT'])
def atualizar_precatorio(precatorio_id):
    """Atualiza um precatório existente"""
    try:
        precatorio = Precatorio.query.get_or_404(precatorio_id)
        data = request.get_json()
        
        # Campos que podem ser atualizados
        updatable_fields = ['valor_atualizado', 'percentual_desagio', 'descricao', 
                           'data_vencimento', 'status']
        
        for field in updatable_fields:
            if field in data:
                if field == 'valor_atualizado' or field == 'percentual_desagio':
                    setattr(precatorio, field, Decimal(str(data[field])) if data[field] else None)
                elif field == 'data_vencimento':
                    setattr(precatorio, field, datetime.strptime(data[field], '%Y-%m-%d').date() if data[field] else None)
                elif field == 'status':
                    setattr(precatorio, field, StatusPrecatorio(data[field]))
                else:
                    setattr(precatorio, field, data[field])
        
        precatorio.updated_at = datetime.utcnow()
        db.session.commit()
        
        return jsonify({
            'success': True,
            'data': precatorio.to_dict(),
            'message': 'Precatório atualizado com sucesso'
        })
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'success': False, 'error': str(e)}), 500

@precatorio_bp.route('/precatorios/<int:precatorio_id>/propostas', methods=['GET'])
def listar_propostas(precatorio_id):
    """Lista propostas para um precatório"""
    try:
        precatorio = Precatorio.query.get_or_404(precatorio_id)
        propostas = Proposta.query.filter_by(precatorio_id=precatorio_id).order_by(Proposta.created_at.desc()).all()
        
        return jsonify({
            'success': True,
            'data': [p.to_dict() for p in propostas]
        })
        
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@precatorio_bp.route('/precatorios/<int:precatorio_id>/propostas', methods=['POST'])
def criar_proposta(precatorio_id):
    """Cria uma proposta para um precatório"""
    try:
        precatorio = Precatorio.query.get_or_404(precatorio_id)
        data = request.get_json()
        
        # Validações
        required_fields = ['investidor_id', 'valor_proposta', 'percentual_desagio']
        for field in required_fields:
            if field not in data:
                return jsonify({'success': False, 'error': f'Campo {field} é obrigatório'}), 400
        
        # Verificar se o investidor existe
        investidor = User.query.get(data['investidor_id'])
        if not investidor:
            return jsonify({'success': False, 'error': 'Investidor não encontrado'}), 404
        
        # Criar a proposta
        proposta = Proposta(
            precatorio_id=precatorio_id,
            investidor_id=data['investidor_id'],
            valor_proposta=Decimal(str(data['valor_proposta'])),
            percentual_desagio=Decimal(str(data['percentual_desagio'])),
            observacoes=data.get('observacoes'),
            data_expiracao=datetime.strptime(data['data_expiracao'], '%Y-%m-%d %H:%M:%S') if data.get('data_expiracao') else None
        )
        
        db.session.add(proposta)
        db.session.commit()
        
        return jsonify({
            'success': True,
            'data': proposta.to_dict(),
            'message': 'Proposta criada com sucesso'
        }), 201
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'success': False, 'error': str(e)}), 500

@precatorio_bp.route('/simulador', methods=['POST'])
def simular_desagio():
    """Simula o valor líquido de um precatório com deságio"""
    try:
        data = request.get_json()
        
        if 'valor_precatorio' not in data or 'percentual_desagio' not in data:
            return jsonify({'success': False, 'error': 'Valor do precatório e percentual de deságio são obrigatórios'}), 400
        
        valor_precatorio = Decimal(str(data['valor_precatorio']))
        percentual_desagio = Decimal(str(data['percentual_desagio']))
        
        # Calcular valores
        valor_desagio = valor_precatorio * (percentual_desagio / 100)
        valor_liquido = valor_precatorio - valor_desagio
        
        return jsonify({
            'success': True,
            'data': {
                'valor_original': float(valor_precatorio),
                'percentual_desagio': float(percentual_desagio),
                'valor_desagio': float(valor_desagio),
                'valor_liquido': float(valor_liquido),
                'economia': float(valor_desagio)
            }
        })
        
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@precatorio_bp.route('/estatisticas', methods=['GET'])
def obter_estatisticas():
    """Obtém estatísticas gerais da plataforma"""
    try:
        # Contar precatórios por status
        total_precatorios = Precatorio.query.count()
        precatorios_ativos = Precatorio.query.filter_by(status=StatusPrecatorio.ATIVO).count()
        precatorios_vendidos = Precatorio.query.filter_by(status=StatusPrecatorio.VENDIDO).count()
        
        # Calcular valores totais
        valor_total = db.session.query(db.func.sum(Precatorio.valor_atualizado)).scalar() or 0
        valor_transacionado = db.session.query(db.func.sum(Precatorio.valor_atualizado)).filter_by(status=StatusPrecatorio.VENDIDO).scalar() or 0
        
        # Contar usuários
        total_usuarios = User.query.count()
        
        return jsonify({
            'success': True,
            'data': {
                'total_precatorios': total_precatorios,
                'precatorios_ativos': precatorios_ativos,
                'precatorios_vendidos': precatorios_vendidos,
                'valor_total': float(valor_total),
                'valor_transacionado': float(valor_transacionado),
                'total_usuarios': total_usuarios
            }
        })
        
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500


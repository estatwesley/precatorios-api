from flask_sqlalchemy import SQLAlchemy
from datetime import datetime
from enum import Enum

# Importar db do modelo user para usar a mesma instância
from src.models.user import db

class StatusPrecatorio(Enum):
    PENDENTE = "pendente"
    ATIVO = "ativo"
    VENDIDO = "vendido"
    PROCESSANDO = "processando"
    CANCELADO = "cancelado"

class TipoEntidade(Enum):
    FEDERAL = "federal"
    ESTADUAL = "estadual"
    MUNICIPAL = "municipal"

class Precatorio(db.Model):
    __tablename__ = 'precatorios'
    
    id = db.Column(db.Integer, primary_key=True)
    processo = db.Column(db.String(50), nullable=False, unique=True)
    valor_original = db.Column(db.Numeric(15, 2), nullable=False)
    valor_atualizado = db.Column(db.Numeric(15, 2), nullable=False)
    entidade_devedora = db.Column(db.String(200), nullable=False)
    tipo_entidade = db.Column(db.Enum(TipoEntidade), nullable=False)
    data_sentenca = db.Column(db.Date, nullable=False)
    data_vencimento = db.Column(db.Date, nullable=True)
    percentual_desagio = db.Column(db.Numeric(5, 2), nullable=True)
    status = db.Column(db.Enum(StatusPrecatorio), default=StatusPrecatorio.PENDENTE)
    descricao = db.Column(db.Text, nullable=True)
    
    # Relacionamentos
    cedente_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    cessionario_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=True)
    
    # Metadados
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.id,
            'processo': self.processo,
            'valor_original': float(self.valor_original),
            'valor_atualizado': float(self.valor_atualizado),
            'entidade_devedora': self.entidade_devedora,
            'tipo_entidade': self.tipo_entidade.value,
            'data_sentenca': self.data_sentenca.isoformat() if self.data_sentenca else None,
            'data_vencimento': self.data_vencimento.isoformat() if self.data_vencimento else None,
            'percentual_desagio': float(self.percentual_desagio) if self.percentual_desagio else None,
            'status': self.status.value,
            'descricao': self.descricao,
            'cedente_id': self.cedente_id,
            'cessionario_id': self.cessionario_id,
            'created_at': self.created_at.isoformat(),
            'updated_at': self.updated_at.isoformat(),
            'valor_liquido': float(self.valor_atualizado * (1 - (self.percentual_desagio or 0) / 100)) if self.percentual_desagio else float(self.valor_atualizado)
        }

class DocumentoPrecatorio(db.Model):
    __tablename__ = 'documentos_precatorio'
    
    id = db.Column(db.Integer, primary_key=True)
    precatorio_id = db.Column(db.Integer, db.ForeignKey('precatorios.id'), nullable=False)
    nome_arquivo = db.Column(db.String(255), nullable=False)
    tipo_documento = db.Column(db.String(50), nullable=False)  # sentenca, procuracao, identidade, etc.
    caminho_arquivo = db.Column(db.String(500), nullable=False)
    tamanho_arquivo = db.Column(db.Integer, nullable=False)
    mime_type = db.Column(db.String(100), nullable=False)
    verificado = db.Column(db.Boolean, default=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.id,
            'precatorio_id': self.precatorio_id,
            'nome_arquivo': self.nome_arquivo,
            'tipo_documento': self.tipo_documento,
            'tamanho_arquivo': self.tamanho_arquivo,
            'mime_type': self.mime_type,
            'verificado': self.verificado,
            'created_at': self.created_at.isoformat()
        }

class Proposta(db.Model):
    __tablename__ = 'propostas'
    
    id = db.Column(db.Integer, primary_key=True)
    precatorio_id = db.Column(db.Integer, db.ForeignKey('precatorios.id'), nullable=False)
    investidor_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    valor_proposta = db.Column(db.Numeric(15, 2), nullable=False)
    percentual_desagio = db.Column(db.Numeric(5, 2), nullable=False)
    status = db.Column(db.String(20), default='pendente')  # pendente, aceita, rejeitada, cancelada
    observacoes = db.Column(db.Text, nullable=True)
    data_expiracao = db.Column(db.DateTime, nullable=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.id,
            'precatorio_id': self.precatorio_id,
            'investidor_id': self.investidor_id,
            'valor_proposta': float(self.valor_proposta),
            'percentual_desagio': float(self.percentual_desagio),
            'status': self.status,
            'observacoes': self.observacoes,
            'data_expiracao': self.data_expiracao.isoformat() if self.data_expiracao else None,
            'created_at': self.created_at.isoformat(),
            'updated_at': self.updated_at.isoformat()
        }


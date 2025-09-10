import os
import sys
# DON'T CHANGE THIS !!!
sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))

from flask import Flask, send_from_directory
from flask_cors import CORS
from src.models.user import db, User, TipoUsuario
from src.models.precatorio import Precatorio, DocumentoPrecatorio, Proposta, StatusPrecatorio, TipoEntidade
from src.routes.user import user_bp
from src.routes.auth import auth_bp
from src.routes.precatorio import precatorio_bp
from datetime import datetime, date
from decimal import Decimal

app = Flask(__name__, static_folder=os.path.join(os.path.dirname(__file__), 'static'))
app.config['SECRET_KEY'] = 'asdf#FGSgvasgf$5$WGT'

# Configurar CORS para permitir requisições do frontend
CORS(app, origins=['*'])

# Registrar blueprints
app.register_blueprint(user_bp, url_prefix='/api')
app.register_blueprint(auth_bp, url_prefix='/api/auth')
app.register_blueprint(precatorio_bp, url_prefix='/api')

# Configurar banco de dados
app.config['SQLALCHEMY_DATABASE_URI'] = f"sqlite:///{os.path.join(os.path.dirname(__file__), 'database', 'app.db')}"
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db.init_app(app)

def create_sample_data():
    """Cria dados de exemplo para teste"""
    try:
        # Criar usuários de exemplo
        if User.query.count() == 0:
            # Cedente
            cedente = User(
                nome_completo="Maria Silva Santos",
                email="maria@email.com",
                tipo_usuario=TipoUsuario.CEDENTE,
                cpf_cnpj="123.456.789-00",
                telefone="(11) 99999-1234",
                endereco="Rua das Flores, 123 - São Paulo/SP"
            )
            cedente.set_password("123456")
            
            # Investidor
            investidor = User(
                nome_completo="João Oliveira Costa",
                email="joao@email.com",
                tipo_usuario=TipoUsuario.CESSIONARIO,
                cpf_cnpj="987.654.321-00",
                telefone="(11) 88888-5678",
                endereco="Av. Paulista, 1000 - São Paulo/SP"
            )
            investidor.set_password("123456")
            
            # Admin
            admin = User(
                nome_completo="Administrador Sistema",
                email="admin@precatorios.com",
                tipo_usuario=TipoUsuario.ADMIN,
                telefone="(11) 77777-9999"
            )
            admin.set_password("admin123")
            
            db.session.add_all([cedente, investidor, admin])
            db.session.commit()
            
            # Criar precatórios de exemplo
            precatorios_exemplo = [
                {
                    'processo': '2025-1977',
                    'valor_original': 1200000.00,
                    'valor_atualizado': 1200000.00,
                    'entidade_devedora': 'Governo Federal',
                    'tipo_entidade': TipoEntidade.FEDERAL,
                    'data_sentenca': date(2023, 3, 15),
                    'data_vencimento': date(2025, 12, 22),
                    'percentual_desagio': 30.0,
                    'status': StatusPrecatorio.ATIVO,
                    'descricao': 'Precatório federal com boa liquidez',
                    'cedente_id': cedente.id
                },
                {
                    'processo': '2028-1978',
                    'valor_original': 380000.00,
                    'valor_atualizado': 380000.00,
                    'entidade_devedora': 'Estado de São Paulo',
                    'tipo_entidade': TipoEntidade.ESTADUAL,
                    'data_sentenca': date(2022, 8, 10),
                    'data_vencimento': date(2026, 8, 10),
                    'percentual_desagio': 25.0,
                    'status': StatusPrecatorio.ATIVO,
                    'descricao': 'Precatório estadual com histórico de pagamento',
                    'cedente_id': cedente.id
                },
                {
                    'processo': '2023-1775',
                    'valor_original': 180000.00,
                    'valor_atualizado': 180000.00,
                    'entidade_devedora': 'Estado de Minas Gerais',
                    'tipo_entidade': TipoEntidade.ESTADUAL,
                    'data_sentenca': date(2023, 2, 8),
                    'data_vencimento': date(2025, 8, 5),
                    'percentual_desagio': 20.0,
                    'status': StatusPrecatorio.ATIVO,
                    'descricao': 'Precatório com prazo curto',
                    'cedente_id': cedente.id
                },
                {
                    'processo': '2024-2001',
                    'valor_original': 550000.00,
                    'valor_atualizado': 550000.00,
                    'entidade_devedora': 'Estado de São Paulo',
                    'tipo_entidade': TipoEntidade.ESTADUAL,
                    'data_sentenca': date(2022, 12, 12),
                    'data_vencimento': date(2026, 8, 12),
                    'percentual_desagio': 25.0,
                    'status': StatusPrecatorio.ATIVO,
                    'descricao': 'Precatório estadual com boa rentabilidade',
                    'cedente_id': cedente.id
                },
                {
                    'processo': '2024-3001',
                    'valor_original': 350000.00,
                    'valor_atualizado': 350000.00,
                    'entidade_devedora': 'Governo Federal',
                    'tipo_entidade': TipoEntidade.FEDERAL,
                    'data_sentenca': date(2023, 1, 1),
                    'data_vencimento': date(2025, 8, 1),
                    'percentual_desagio': 30.0,
                    'status': StatusPrecatorio.ATIVO,
                    'descricao': 'Precatório federal de curto prazo',
                    'cedente_id': cedente.id
                }
            ]
            
            for p_data in precatorios_exemplo:
                precatorio = Precatorio(**p_data)
                db.session.add(precatorio)
            
            db.session.commit()
            print("Dados de exemplo criados com sucesso!")
            
    except Exception as e:
        print(f"Erro ao criar dados de exemplo: {e}")
        db.session.rollback()

with app.app_context():
    db.create_all()
    create_sample_data()

@app.route('/', defaults={'path': ''})
@app.route('/<path:path>')
def serve(path):
    static_folder_path = app.static_folder
    if static_folder_path is None:
            return "Static folder not configured", 404

    if path != "" and os.path.exists(os.path.join(static_folder_path, path)):
        return send_from_directory(static_folder_path, path)
    else:
        index_path = os.path.join(static_folder_path, 'index.html')
        if os.path.exists(index_path):
            return send_from_directory(static_folder_path, 'index.html')
        else:
            return "index.html not found", 404

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)

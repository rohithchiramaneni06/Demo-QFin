from flask import Flask, jsonify
from flask_cors import CORS
from flask_jwt_extended import JWTManager
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Import routes
from api.routes.auth import auth_bp
from api.routes.portfolio import portfolio_bp

# Create Flask app
app = Flask(__name__)

# Configure app
app.config['JWT_SECRET_KEY'] = os.environ.get('JWT_SECRET_KEY', 'dev-secret-key')
app.config['JWT_ACCESS_TOKEN_EXPIRES'] = 86400  # 24 hours

# Initialize extensions
jwt = JWTManager(app)

# Enable CORS only for API routes
# CORS(app, resources={r"/api/*": {"origins": "http://localhost:5173"}})
CORS(app, resources={r"/api/*": {"origins": "*"}}, supports_credentials=True)
# CORS(app)


# Register blueprints with /api prefix
app.register_blueprint(auth_bp, url_prefix='/api/auth')
app.register_blueprint(portfolio_bp, url_prefix='/api/portfolio')

# Root route
@app.route('/')
def index():
    return jsonify({
        'message': 'Welcome to QFIN API',
        'status': 'online'
    })

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port, debug=True)

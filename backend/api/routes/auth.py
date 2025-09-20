from flask import Blueprint, request, jsonify
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity

auth_bp = Blueprint('auth', __name__)

# In-memory user storage
users = {
    'test': {
        'username': 'test',
        'password': '12345',  # In a real app, this should be hashed
        'email': 'test@example.com',
        'id': 1,
        'roles': ['USER']
    }
}

@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    username = data.get('username')
    password = data.get('password')

    if not username or not password:
        return jsonify({'error': 'Missing username or password'}), 400

    user = users.get(username)
    if not user or user['password'] != password:
        return jsonify({'error': 'Invalid username or password'}), 401

    # JWT identity must be string/int
    access_token = create_access_token(identity=str(user['id']))

    return jsonify({
        'token': access_token,
        'user': {
            'id': user['id'],
            'username': user['username'],
            'email': user['email'],
            'roles': user['roles']
        }
    })

@auth_bp.route('/register', methods=['POST'])
def register():
    data = request.get_json()
    username = data.get('username')
    password = data.get('password')
    email = data.get('email')

    if not username or not password or not email:
        return jsonify({'error': 'Missing required fields'}), 400

    if username in users:
        return jsonify({'success': True, 'message': 'User already exists'})

    # Create new user
    user_id = len(users) + 1
    users[username] = {
        'username': username,
        'password': password,
        'email': email,
        'id': user_id,
        'roles': ['USER']
    }

    return jsonify({'success': True, 'message': 'Registration successful'})

@auth_bp.route('/me', methods=['GET'])
@jwt_required()
def get_user_profile():
    user_id = get_jwt_identity()
    current_user = next((u for u in users.values() if u['id'] == int(user_id)), None)
    if not current_user:
        return jsonify({'error': 'User not found'}), 404
    return jsonify(current_user)

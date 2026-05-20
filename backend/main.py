import sqlite3
import json
from flask import Flask, jsonify, request
from flask_cors import CORS
import os
import hashlib

app = Flask(__name__)
CORS(app)

DB_PATH = 'goodybro.db'

def get_db_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db_connection()
    c = conn.cursor()
    
    # Users Table
    c.execute('''
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL,
            bio TEXT,
            location TEXT,
            private_account BOOLEAN DEFAULT 0,
            show_activity BOOLEAN DEFAULT 1
        )
    ''')

    # Interests Table
    c.execute('''
        CREATE TABLE IF NOT EXISTS interests (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            tag TEXT NOT NULL,
            FOREIGN KEY (user_id) REFERENCES users (id)
        )
    ''')

    # Friends Table
    c.execute('''
        CREATE TABLE IF NOT EXISTS friends (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id_1 INTEGER NOT NULL,
            user_id_2 INTEGER NOT NULL,
            status TEXT DEFAULT 'accepted',
            FOREIGN KEY (user_id_1) REFERENCES users (id),
            FOREIGN KEY (user_id_2) REFERENCES users (id),
            UNIQUE(user_id_1, user_id_2)
        )
    ''')

    # Check if avatar column exists in users, if not, add it
    c.execute("PRAGMA table_info(users)")
    columns = [col[1] for col in c.fetchall()]
    if 'avatar' not in columns:
        c.execute("ALTER TABLE users ADD COLUMN avatar TEXT")

    conn.commit()
    conn.close()

def hash_password(password):
    return hashlib.sha256(password.encode()).hexdigest()

# Initialize DB on startup
if not os.path.exists(DB_PATH):
    init_db()
    print("Initialized Database.")
else:
    # Always try to create tables just in case
    init_db()

@app.route('/')
def index():
    return jsonify({"status": "GoodyBro API Running!", "database": DB_PATH})

@app.route('/api/auth/signup', methods=['POST'])
def signup():
    data = request.json
    name = data.get('name')
    email = data.get('email')
    password = data.get('password')
    location = data.get('location', '')
    avatar = data.get('avatar', '')
    interests = data.get('interests', [])

    if not all([name, email, password]):
        return jsonify({"error": "Missing required fields"}), 400

    conn = get_db_connection()
    c = conn.cursor()
    
    try:
        c.execute("INSERT INTO users (name, email, password, location, avatar) VALUES (?, ?, ?, ?, ?)", 
                  (name, email, hash_password(password), location, avatar))
        user_id = c.lastrowid
        
        for tag in interests:
            c.execute("INSERT INTO interests (user_id, tag) VALUES (?, ?)", (user_id, tag))
            
        conn.commit()
        return jsonify({"message": "User created successfully", "user_id": user_id}), 201
    except sqlite3.IntegrityError:
        return jsonify({"error": "Email already exists"}), 409
    finally:
        conn.close()

@app.route('/api/auth/login', methods=['POST'])
def login():
    data = request.json
    email = data.get('email')
    password = data.get('password')

    if not all([email, password]):
        return jsonify({"error": "Missing email or password"}), 400

    conn = get_db_connection()
    c = conn.cursor()
    user = c.execute("SELECT * FROM users WHERE email = ? AND password = ?", 
                     (email, hash_password(password))).fetchone()
    conn.close()

    if user:
        user_dict = dict(user)
        return jsonify({
            "message": "Login successful",
            "user": {
                "id": user_dict.get('id'),
                "name": user_dict.get('name'),
                "email": user_dict.get('email'),
                "bio": user_dict.get('bio'),
                "location": user_dict.get('location'),
                "avatar": user_dict.get('avatar', ''),
                "private_account": bool(user_dict.get('private_account')),
                "show_activity": bool(user_dict.get('show_activity'))
            }
        }), 200
    else:
        return jsonify({"error": "Invalid credentials"}), 401

@app.route('/api/user/<int:user_id>/settings', methods=['PUT'])
def update_settings(user_id):
    data = request.json
    name = data.get('name')
    email = data.get('email')
    bio = data.get('bio')
    private_account = data.get('private_account')
    show_activity = data.get('show_activity')

    conn = get_db_connection()
    c = conn.cursor()
    
    c.execute('''
        UPDATE users 
        SET name=?, email=?, bio=?, private_account=?, show_activity=?
        WHERE id=?
    ''', (name, email, bio, private_account, show_activity, user_id))
    
    conn.commit()
    conn.close()
    
    return jsonify({"message": "Settings updated successfully"}), 200

if __name__ == '__main__':
    app.run(debug=True, port=5000)

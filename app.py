
from flask import Flask, render_template, request, jsonify, session, redirect
from werkzeug.security import generate_password_hash, check_password_hash
import sqlite3
import os
from functools import wraps

app = Flask(__name__)

# Secret key for managing user sessions
app.secret_key = os.environ.get(
    "SECRET_KEY",
    "temporary-development-key-change-before-deployment"
)

DATABASE = "health.db"


# ---------------- DATABASE CONNECTION ----------------

def get_db():
    conn = sqlite3.connect(DATABASE)
    conn.row_factory = sqlite3.Row
    return conn


# ---------------- CREATE DATABASE TABLES ----------------

def create_tables():
    conn = get_db()

    # Users table
    conn.execute("""
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            password_hash TEXT NOT NULL
        )
    """)

    # Patient profile table
    conn.execute("""
        CREATE TABLE IF NOT EXISTS profiles (
            user_id INTEGER PRIMARY KEY,
            age INTEGER,
            gender TEXT,
            blood_group TEXT,
            emergency_contact TEXT,
            FOREIGN KEY(user_id) REFERENCES users(id)
        )
    """)

    conn.commit()
    conn.close()


# ---------------- LOGIN PROTECTION ----------------

def login_required(function):
    @wraps(function)
    def wrapper(*args, **kwargs):

        if "user_id" not in session:
            return redirect("/login")

        return function(*args, **kwargs)

    return wrapper


# ---------------- WEBSITE PAGES ----------------

@app.route("/")
def home():
    return redirect("/register")


@app.route("/register")
def register_page():
    return render_template("register.html")


@app.route("/login")
def login_page():
    return render_template("login.html")


@app.route("/dashboard")
@login_required
def dashboard_page():
    return render_template("dashboard.html")


@app.route("/profile")
@login_required
def profile_page():
    return render_template("profile.html")


@app.route("/bmi")
@login_required
def bmi_page():
    return render_template("bmi.html")


@app.route("/medication")
@login_required
def medication_page():
    return render_template("medication.html")


@app.route("/queue")
@login_required
def queue_page():
    return render_template("queue.html")

# ---------------- REGISTRATION API ----------------

@app.route("/api/register", methods=["POST"])
def register_user():

    data = request.get_json() or {}

    name = data.get("name", "").strip()
    email = data.get("email", "").strip().lower()
    password = data.get("password", "")

    if not name or not email or not password:
        return jsonify({
            "message": "Please fill all fields."
        }), 400

    if len(password) < 8:
        return jsonify({
            "message": "Password must contain at least 8 characters."
        }), 400

    # Hash password before saving
    password_hash = generate_password_hash(password)

    conn = get_db()

    try:
        cursor = conn.execute("""
            INSERT INTO users (name, email, password_hash)
            VALUES (?, ?, ?)
        """, (name, email, password_hash))

        user_id = cursor.lastrowid

        conn.execute("""
            INSERT INTO profiles (user_id)
            VALUES (?)
        """, (user_id,))

        conn.commit()

        return jsonify({
            "message": "Registration successful!"
        }), 201

    except sqlite3.IntegrityError:

        return jsonify({
            "message": "This email is already registered."
        }), 409

    finally:
        conn.close()


# ---------------- LOGIN API ----------------

@app.route("/api/login", methods=["POST"])
def login_user():

    data = request.get_json() or {}

    email = data.get("email", "").strip().lower()
    password = data.get("password", "")

    conn = get_db()

    user = conn.execute("""
        SELECT * FROM users WHERE email = ?
    """, (email,)).fetchone()

    conn.close()

    if user and check_password_hash(
        user["password_hash"], password
    ):

        session.clear()
        session["user_id"] = user["id"]

        return jsonify({
            "message": "Login successful!",
            "name": user["name"]
        })

    return jsonify({
        "message": "Invalid email or password."
    }), 401


# ---------------- GET CURRENT USER ----------------

@app.route("/api/me")
@login_required
def get_current_user():

    conn = get_db()

    user = conn.execute("""
        SELECT name, email FROM users
        WHERE id = ?
    """, (session["user_id"],)).fetchone()

    conn.close()

    if not user:
        session.clear()

        return jsonify({
            "message": "User not found."
        }), 404

    return jsonify(dict(user))


# ---------------- GET PROFILE ----------------

@app.route("/api/profile", methods=["GET"])
@login_required
def get_profile():

    conn = get_db()

    profile = conn.execute("""
        SELECT users.name, users.email,
               profiles.age, profiles.gender,
               profiles.blood_group,
               profiles.emergency_contact
        FROM users
        JOIN profiles ON users.id = profiles.user_id
        WHERE users.id = ?
    """, (session["user_id"],)).fetchone()

    conn.close()

    if not profile:
        return jsonify({
            "message": "Profile not found."
        }), 404

    return jsonify(dict(profile))


# ---------------- UPDATE PROFILE ----------------

@app.route("/api/profile", methods=["POST"])
@login_required
def update_profile():

    data = request.get_json() or {}

    age = data.get("age")
    gender = data.get("gender", "")
    blood_group = data.get("bloodGroup", "")
    emergency_contact = data.get("emergencyContact", "")

    if age not in (None, ""):

        try:
            age = int(age)

            if age < 1 or age > 120:
                raise ValueError

        except (ValueError, TypeError):

            return jsonify({
                "message": "Please enter a valid age."
            }), 400

    else:
        age = None

    conn = get_db()

    conn.execute("""
        UPDATE profiles
        SET age = ?, gender = ?, blood_group = ?,
            emergency_contact = ?
        WHERE user_id = ?
    """, (
        age,
        gender,
        blood_group,
        emergency_contact,
        session["user_id"]
    ))

    conn.commit()
    conn.close()

    return jsonify({
        "message": "Profile saved successfully!"
    })


# ---------------- LOGOUT ----------------

@app.route("/api/logout", methods=["POST"])
def logout_user():

    session.clear()

    return jsonify({
        "message": "Logged out successfully."
    })


# ---------------- RUN APPLICATION ----------------

if __name__ == "__main__":

    create_tables()

    app.run(debug=True)


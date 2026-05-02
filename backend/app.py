"""
Flask REST API Backend — Student Portal
Endpoints: Students, Courses, Attendance
"""
from flask import Flask, jsonify, request
from flask_cors import CORS
import sqlite3, os, hashlib
from datetime import date

app = Flask(__name__)
CORS(app)
DB = 'database.db'

# ── DB Setup ──────────────────────────────────────────────────────────────────
def get_db():
    conn = sqlite3.connect(DB)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db()
    conn.executescript('''
        CREATE TABLE IF NOT EXISTS students (
            id       INTEGER PRIMARY KEY AUTOINCREMENT,
            name     TEXT NOT NULL,
            email    TEXT UNIQUE NOT NULL,
            roll_no  TEXT UNIQUE NOT NULL,
            branch   TEXT NOT NULL,
            semester INTEGER NOT NULL,
            cgpa     REAL DEFAULT 0.0
        );
        CREATE TABLE IF NOT EXISTS courses (
            id       INTEGER PRIMARY KEY AUTOINCREMENT,
            code     TEXT UNIQUE NOT NULL,
            name     TEXT NOT NULL,
            credits  INTEGER NOT NULL,
            faculty  TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS attendance (
            id         INTEGER PRIMARY KEY AUTOINCREMENT,
            student_id INTEGER REFERENCES students(id),
            course_id  INTEGER REFERENCES courses(id),
            date       TEXT NOT NULL,
            status     TEXT CHECK(status IN ("Present","Absent","Late")) NOT NULL
        );
    ''')
    # Seed data
    students = [
        ('Parth Tripathi', 'parth@gec.ac.in', 'CS2022001', 'CSE', 7, 7.03),
        ('Ananya Sharma',  'ananya@gec.ac.in','CS2022002', 'CSE', 7, 8.21),
        ('Rohit Verma',    'rohit@gec.ac.in', 'CS2022003', 'CSE', 7, 6.85),
        ('Sneha Patel',    'sneha@gec.ac.in', 'CS2022004', 'CSE', 7, 9.10),
        ('Aditya Kumar',   'aditya@gec.ac.in','CS2022005', 'CSE', 7, 7.55),
    ]
    courses = [
        ('CS701','Data Structures & Algorithms', 4, 'Dr. R. Sharma'),
        ('CS702','Machine Learning',             3, 'Dr. P. Gupta'),
        ('CS703','Computer Networks',            3, 'Dr. S. Mishra'),
        ('CS704','Software Engineering',         4, 'Dr. A. Tiwari'),
    ]
    try:
        conn.executemany('INSERT OR IGNORE INTO students(name,email,roll_no,branch,semester,cgpa) VALUES(?,?,?,?,?,?)', students)
        conn.executemany('INSERT OR IGNORE INTO courses(code,name,credits,faculty) VALUES(?,?,?,?)', courses)
        conn.commit()
    except: pass
    conn.close()

# ── STUDENTS ──────────────────────────────────────────────────────────────────
@app.route('/api/students', methods=['GET'])
def get_students():
    conn = get_db()
    students = conn.execute('SELECT * FROM students ORDER BY roll_no').fetchall()
    conn.close()
    return jsonify([dict(s) for s in students])

@app.route('/api/students/<int:sid>', methods=['GET'])
def get_student(sid):
    conn = get_db()
    s = conn.execute('SELECT * FROM students WHERE id=?', (sid,)).fetchone()
    conn.close()
    return jsonify(dict(s)) if s else (jsonify({'error': 'Not found'}), 404)

@app.route('/api/students', methods=['POST'])
def add_student():
    d = request.json
    required = ['name','email','roll_no','branch','semester']
    if not all(k in d for k in required):
        return jsonify({'error': 'Missing fields'}), 400
    conn = get_db()
    try:
        conn.execute(
            'INSERT INTO students(name,email,roll_no,branch,semester,cgpa) VALUES(?,?,?,?,?,?)',
            (d['name'],d['email'],d['roll_no'],d['branch'],d['semester'],d.get('cgpa',0.0))
        )
        conn.commit()
        return jsonify({'message': 'Student added successfully'}), 201
    except sqlite3.IntegrityError:
        return jsonify({'error': 'Email or Roll No already exists'}), 409
    finally:
        conn.close()

@app.route('/api/students/<int:sid>', methods=['DELETE'])
def delete_student(sid):
    conn = get_db()
    conn.execute('DELETE FROM students WHERE id=?', (sid,))
    conn.commit()
    conn.close()
    return jsonify({'message': 'Student deleted'})

# ── COURSES ───────────────────────────────────────────────────────────────────
@app.route('/api/courses', methods=['GET'])
def get_courses():
    conn = get_db()
    courses = conn.execute('SELECT * FROM courses ORDER BY code').fetchall()
    conn.close()
    return jsonify([dict(c) for c in courses])

# ── ATTENDANCE ────────────────────────────────────────────────────────────────
@app.route('/api/attendance', methods=['POST'])
def mark_attendance():
    d = request.json
    conn = get_db()
    conn.execute(
        'INSERT INTO attendance(student_id,course_id,date,status) VALUES(?,?,?,?)',
        (d['student_id'], d['course_id'], d.get('date', str(date.today())), d['status'])
    )
    conn.commit()
    conn.close()
    return jsonify({'message': 'Attendance marked'}), 201

@app.route('/api/attendance/<int:sid>', methods=['GET'])
def get_attendance(sid):
    conn = get_db()
    rows = conn.execute('''
        SELECT a.date, c.name AS course, a.status
        FROM attendance a
        JOIN courses c ON a.course_id = c.id
        WHERE a.student_id = ?
        ORDER BY a.date DESC
    ''', (sid,)).fetchall()
    conn.close()
    return jsonify([dict(r) for r in rows])

@app.route('/api/attendance/stats/<int:sid>', methods=['GET'])
def attendance_stats(sid):
    conn = get_db()
    rows = conn.execute('''
        SELECT c.name AS course,
               SUM(CASE WHEN a.status="Present" THEN 1 ELSE 0 END) AS present,
               COUNT(*) AS total
        FROM attendance a JOIN courses c ON a.course_id=c.id
        WHERE a.student_id=?
        GROUP BY c.name
    ''', (sid,)).fetchall()
    conn.close()
    result = []
    for r in rows:
        pct = round(r['present'] / r['total'] * 100, 1) if r['total'] else 0
        result.append({'course': r['course'], 'present': r['present'],
                       'total': r['total'], 'percentage': pct})
    return jsonify(result)

@app.route('/api/health', methods=['GET'])
def health():
    return jsonify({'status': 'ok', 'message': 'Student Portal API running'})

if __name__ == '__main__':
    init_db()
    print("✅ Database initialised")
    print("🚀 Starting Flask API on http://localhost:5000")
    app.run(debug=True, port=5000)

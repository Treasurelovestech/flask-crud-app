from datetime import datetime
from flask_sqlalchemy import SQLAlchemy
from werkzeug.security import generate_password_hash, check_password_hash

# Instantiate database object-relational mapper
db = SQLAlchemy()

class User(db.Model):
    """Identity table managing registrar authentication and profile authority."""
    __tablename__ = 'users'
    
    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password_hash = db.Column(db.String(255), nullable=False)
    name = db.Column(db.String(100), default="Academic Registrar")
    role = db.Column(db.String(50), default="Academic Registrar")
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def set_password(self, password):
        self.password_hash = generate_password_hash(password)

    def check_password(self, password):
        return check_password_hash(self.password_hash, password)

    def to_dict(self):
        return {
            "id": self.id,
            "email": self.email,
            "name": self.name,
            "role": self.role,
            "created_at": self.created_at.isoformat()
        }


class Student(db.Model):
    """Database entity storing comprehensive scholarly records, grades, and compliance metrics."""
    __tablename__ = 'students'
    
    id = db.Column(db.String(50), primary_key=True)
    roll_number = db.Column(db.String(50), unique=True, nullable=False)
    first_name = db.Column(db.String(100), nullable=False)
    last_name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(150), nullable=False)
    phone = db.Column(db.String(50))
    age = db.Column(db.Integer)
    major = db.Column(db.String(150))  # Renamed visually as Course of Study in frontend
    gpa = db.Column(db.Float, default=0.0)
    status = db.Column(db.String(50), default="Active")  # 'Active', 'Suspended', 'Graduated'
    enrollment_date = db.Column(db.String(50))
    avatar_color = db.Column(db.String(100))
    attendance = db.Column(db.Integer, default=100)
    notes = db.Column(db.Text)
    level = db.Column(db.Integer, nullable=False)  # 100, 200, 300, 400
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            "id": self.id,
            "rollNumber": self.roll_number,
            "firstName": self.first_name,
            "lastName": self.last_name,
            "email": self.email,
            "phone": self.phone,
            "age": self.age,
            "major": self.major,
            "gpa": self.gpa,
            "status": self.status,
            "enrollmentDate": self.enrollment_date,
            "avatarColor": self.avatar_color,
            "attendance": self.attendance,
            "notes": self.notes,
            "level": self.level
        }


class ActivityLog(db.Model):
    """Stores system-wide audits, registry creations, custom exports and deletions."""
    __tablename__ = 'activity_logs'
    
    id = db.Column(db.Integer, primary_key=True)
    action = db.Column(db.String(100), nullable=False)
    details = db.Column(db.Text)
    timestamp = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            "id": self.id,
            "action": self.action,
            "details": self.details,
            "timestamp": self.timestamp.isoformat()
        }

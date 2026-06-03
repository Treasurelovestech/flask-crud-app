import os
import subprocess
import sys

def install_deps():
    try:
        print("Ensuring Flask requirements are installed inside python...")
        subprocess.check_call([sys.executable, "-m", "pip", "install", "-r", "requirements.txt", "--break-system-packages"])
    except Exception as e:
        print(f"Pip installation failed: {e}")
        try:
            subprocess.check_call([sys.executable, "-m", "pip", "install", "-r", "requirements.txt"])
        except Exception as e2:
            print(f"Fallback pip installation failed: {e2}")

install_deps()

import random
from datetime import datetime
from flask import Flask, jsonify, request, session, g
from config import Config
from models import db, User, Student, ActivityLog

# Initialize flask application
app = Flask(__name__)
app.config.from_object(Config)

# Bind database engine
db.init_app(app)

# ==========================================
# SEED DATA COHORTS DEFINITION
# ==========================================

AVATAR_COLORS = [
  'bg-indigo-500 text-white',
  'bg-emerald-500 text-white',
  'bg-blue-500 text-white',
  'bg-amber-500 text-white',
  'bg-rose-500 text-white',
  'bg-purple-500 text-white',
  'bg-orange-500 text-white',
  'bg-sky-500 text-white',
  'bg-teal-500 text-white',
  'bg-violet-500 text-white'
]

MAJOR_SHORTHAND = {
  'Computer Science': 'CS',
  'Data Analytics': 'DA',
  'Mechanical Engineering': 'ME',
  'Business Administration': 'BA',
  'Graphic Design': 'GD',
  'Biological Sciences': 'BS',
  'Electrical Engineering': 'EE'
}

L100_COHORT = [
  { 'f': 'Chinonso', 'l': 'Okafor', 'm': 'Computer Science', 'g': 3.85, 's': 'Active', 'a': 96, 'n': 'Exceptional performance in introductory coursework. Promising coder.' },
  { 'f': 'Ibrahim', 'l': 'Musa', 'm': 'Graphic Design', 'g': 2.84, 's': 'Active', 'a': 78, 'n': 'Shows excellent creative visual thinking. Needs to raise graphic history scores.' },
  { 'f': 'Kelechi', 'l': 'Elueme', 'm': 'Data Analytics', 'g': 3.45, 's': 'Active', 'a': 92, 'n': 'Strong mathematical modeling foundations. Highly attentive.' },
  { 'f': 'Zainab', 'l': 'Alao', 'm': 'Biological Sciences', 'g': 3.10, 's': 'Active', 'a': 88, 'n': 'Outstanding performance in chemistry lab practicals.' },
  { 'f': 'Oluwaseun', 'l': 'Adesina', 'm': 'Electrical Engineering', 'g': 3.62, 's': 'Active', 'a': 95, 'n': 'Pristine circuit design projects. Consistently asks insightful questions.' },
  { 'f': 'Adaobi', 'l': 'Okeke', 'm': 'Computer Science', 'g': 3.90, 's': 'Active', 'a': 97, 'n': 'Top performer in web design fundamentals. Very methodical.' },
  { 'f': 'Tunde', 'l': 'Bakare', 'm': 'Business Administration', 'g': 2.95, 's': 'Active', 'a': 80, 'n': 'Exhibits robust leadership skills during study seminars.' },
  { 'f': 'Ngozi', 'l': 'Opara', 'm': 'Biological Sciences', 'g': 3.55, 's': 'Active', 'a': 94, 'n': 'Methodical approaches to microbiology. Highly persistent.' },
  { 'f': 'Emeka', 'l': 'Nwosu', 'm': 'Mechanical Engineering', 'g': 3.20, 's': 'Active', 'a': 86, 'n': 'Keen practical interest in metal fabrication and drafts.' },
  { 'f': 'Fatimah', 'l': 'Bello', 'm': 'Data Analytics', 'g': 3.75, 's': 'Active', 'a': 93, 'n': 'Analytical solver. Excel spreadsheets design work is outstanding.' },
  { 'f': 'Chidi', 'l': 'Benson', 'm': 'Computer Science', 'g': 1.85, 's': 'Suspended', 'a': 34, 'n': 'Currently suspended for skipping core semesters and non-compliance.' },
  { 'f': 'Yetunde', 'l': 'Yusuf', 'm': 'Graphic Design', 'g': 3.40, 's': 'Active', 'a': 90, 'n': 'Great typography styling sense. Hard-working and team player.' },
  { 'f': 'Chijioke', 'l': 'Obi', 'm': 'Business Administration', 'g': 3.15, 's': 'Active', 'a': 89, 'n': 'Demonstrates keen entrepreneurial thinking during case reviews.' },
  { 'f': 'Halima', 'l': 'Dantata', 'm': 'Biological Sciences', 'g': 3.68, 's': 'Active', 'a': 96, 'n': 'Brilliant student with analytical research output. High potential.' },
  { 'f': 'Segun', 'l': 'Awolowo', 'm': 'Electrical Engineering', 'g': 2.75, 's': 'Active', 'a': 82, 'n': 'Active class participations; working on mathematical derivations.' },
  { 'f': 'Amarachi', 'l': 'Nze', 'm': 'Data Analytics', 'g': 3.80, 's': 'Active', 'a': 98, 'n': 'Pioneered several algorithmic charts in statistics. Excellent grade.' },
  { 'f': 'Yusuf', 'l': 'Lawal', 'm': 'Mechanical Engineering', 'g': 3.12, 's': 'Active', 'a': 85, 'n': 'Highly disciplined. Shows promising structural engineering drafts.' },
  { 'f': 'Blessing', 'l': 'Idoko', 'm': 'Computer Science', 'g': 3.50, 's': 'Active', 'a': 92, 'n': 'Remarkable research in computer networks basics. Detail-oriented.' },
  { 'f': 'Temitope', 'l': 'Soyinka', 'm': 'Graphic Design', 'g': 3.33, 's': 'Active', 'a': 88, 'n': 'Exceptional logo branding sketches. Consistently reliable.' },
  { 'f': 'Olanrewaju', 'l': 'Jinadu', 'm': 'Business Administration', 'g': 3.02, 's': 'Active', 'a': 87, 'n': 'Solid understanding of modern business models and microeconomics.' }
]

L200_COHORT = [
  { 'f': 'Babajide', 'l': 'Adeniran', 'm': 'Data Analytics', 'g': 3.92, 's': 'Active', 'a': 98, 'n': 'Oustanding research in SQL queries. Leads the level cohort.' },
  { 'f': 'Chioma', 'l': 'Nwachukwu', 'm': 'Computer Science', 'g': 3.78, 's': 'Active', 'a': 92, 'n': 'Exceptional builder, co-organized local campus code-jam.' },
  { 'f': 'Amara', 'l': 'Chidi', 'm': 'Mechanical Engineering', 'g': 3.12, 's': 'Active', 'a': 85, 'n': 'Passionate about engine thermodynamics and mechanical fittings.' },
  { 'f': 'Aisha', 'l': 'YarAdua', 'm': 'Biological Sciences', 'g': 3.42, 's': 'Active', 'a': 90, 'n': 'Very strong performance in genetics and organic chemistry reports.' },
  { 'f': 'Olumide', 'l': 'Balogun', 'm': 'Business Administration', 'g': 2.15, 's': 'Suspended', 'a': 45, 'n': 'Suspension status due to exam infractions. Counselor-reviewed files.' },
  { 'f': 'Chinedu', 'l': 'Achebe', 'm': 'Electrical Engineering', 'g': 3.54, 's': 'Active', 'a': 93, 'n': 'Promising work with microprocessor modeling and digital systems.' },
  { 'f': 'Funmi', 'l': 'Alakija', 'm': 'Graphic Design', 'g': 3.65, 's': 'Active', 'a': 94, 'n': 'Creative coordinator for level art exhibition. Talented illustrator.' },
  { 'f': 'Abubakar', 'l': 'Sani', 'm': 'Computer Science', 'g': 2.88, 's': 'Active', 'a': 81, 'n': 'Dynamic software builder. Gaining strength in data structures.' },
  { 'f': 'Ebuka', 'l': 'Ezenwa', 'm': 'Mechanical Engineering', 'g': 3.10, 's': 'Active', 'a': 87, 'n': 'Great teamwork output in thermal power lab assessments.' },
  { 'f': 'Bose', 'l': 'Olorunsola', 'm': 'Business Administration', 'g': 3.35, 's': 'Active', 'a': 91, 'n': 'Adept in commercial law assignments and case studies.' },
  { 'f': 'Damilola', 'l': 'Okupe', 'm': 'Biological Sciences', 'g': 3.28, 's': 'Active', 'a': 86, 'n': 'Highly analytical mindset, strong biology portfolio.' },
  { 'f': 'Nneka', 'l': 'Egwu', 'm': 'Data Analytics', 'g': 3.72, 's': 'Active', 'a': 95, 'n': 'Exceptional parsing speed, very active in data analytics hub.' },
  { 'f': 'Tokunbo', 'l': 'Abiola', 'm': 'Electrical Engineering', 'g': 3.01, 's': 'Active', 'a': 84, 'n': 'Good grasp in circuits theory. Working on power simulation grades.' },
  { 'f': 'Bashir', 'l': 'Aminu', 'm': 'Computer Science', 'g': 3.48, 's': 'Active', 'a': 91, 'n': 'Capable system administrator with high interest in Linux systems.' },
  { 'f': 'Ifeoma', 'l': 'Anyanwu', 'm': 'Graphic Design', 'g': 3.52, 's': 'Active', 'a': 92, 'n': 'Exhibits sharp composition and modern web interface design.' },
  { 'f': 'Kolawole', 'l': 'Davies', 'm': 'Business Administration', 'g': 2.92, 's': 'Active', 'a': 83, 'n': 'Passionate about marketing strategies. Practical thinker.' },
  { 'f': 'Maryam', 'l': 'Dangote', 'm': 'Data Analytics', 'g': 3.84, 's': 'Active', 'a': 97, 'n': 'Stunning predictive charts. Shows top quantitative ability.' },
  { 'f': 'Chukwudi', 'l': 'Soludo', 'm': 'Mechanical Engineering', 'g': 3.60, 's': 'Active', 'a': 94, 'n': 'Brilliant kinematics homework results. Enthusiastic and precise.' },
  { 'f': 'Ronke', 'l': 'Odumosu', 'm': 'Biological Sciences', 'g': 3.19, 's': 'Active', 'a': 88, 'n': 'Maintains balanced performance across cell biology courses.' },
  { 'f': 'Gboyega', 'l': 'Oyetola', 'm': 'Computer Science', 'g': 3.56, 's': 'Active', 'a': 93, 'n': 'Reliable systems coder. Active participant in software labs.' }
]

L300_COHORT = [
  { 'f': 'Dayo', 'l': 'Ojelabi', 'm': 'Computer Science', 'g': 3.71, 's': 'Active', 'a': 95, 'n': 'Outstanding progress in compiler design and cloud applications.' },
  { 'f': 'Kemi', 'l': 'Adeosun', 'm': 'Business Administration', 'g': 3.66, 's': 'Active', 'a': 94, 'n': 'Remarkable research in micro-finance models. Level cohort leader.' },
  { 'f': 'Tochukwu', 'l': 'Eze', 'm': 'Mechanical Engineering', 'g': 3.25, 's': 'Active', 'a': 89, 'n': 'Strong mechanical design skills. Very reliable in machine drawings.' },
  { 'f': 'Sadiya', 'l': 'Farouq', 'm': 'Biological Sciences', 'g': 3.52, 's': 'Active', 'a': 91, 'n': 'High marks in genetics and microbiology laboratory work.' },
  { 'f': 'Kayode', 'l': 'Fayemi', 'm': 'Electrical Engineering', 'g': 3.09, 's': 'Active', 'a': 86, 'n': 'Excellent understanding of control systems and signal processing.' },
  { 'f': 'Uche', 'l': 'Uzodinma', 'm': 'Data Analytics', 'g': 3.82, 's': 'Active', 'a': 96, 'n': 'Fascinated by predictive science algorithms. Highly disciplined.' },
  { 'f': 'Funlayo', 'l': 'Ransome', 'm': 'Graphic Design', 'g': 3.58, 's': 'Active', 'a': 93, 'n': 'Distinctive artistic expression and professional typography styling.' },
  { 'f': 'Bello', 'l': 'Masari', 'm': 'Computer Science', 'g': 1.95, 's': 'Suspended', 'a': 42, 'n': 'Awaiting disciplinary hearing for persistent unexplained academic absence.' },
  { 'f': 'Tariye', 'l': 'Gbadamosi', 'm': 'Mechanical Engineering', 'g': 3.19, 's': 'Active', 'a': 88, 'n': 'Committed and focus-driven. Good research insights into fluid dynamics.' },
  { 'f': 'Ogechi', 'l': 'Onuoha', 'm': 'Business Administration', 'g': 3.32, 's': 'Active', 'a': 91, 'n': 'Shows great talent in brand management and strategic evaluations.' },
  { 'f': 'Nasir', 'l': 'ElRufai', 'm': 'Biological Sciences', 'g': 3.45, 's': 'Active', 'a': 92, 'n': 'Solid expertise in research surveys. Delivers concise reports.' },
  { 'f': 'Gladys', 'l': 'Asaku', 'm': 'Data Analytics', 'g': 3.63, 's': 'Active', 'a': 93, 'n': 'Strong predictive modeling layouts. Shows keen attention to database sanity.' },
  { 'f': 'Dele', 'l': 'Alake', 'm': 'Electrical Engineering', 'g': 2.82, 's': 'Active', 'a': 80, 'n': 'Practical engineering designer. Active in telecommunications lab.' },
  { 'f': 'Amina', 'l': 'Mohammed', 'm': 'Computer Science', 'g': 3.96, 's': 'Active', 'a': 99, 'n': 'Flawless academic performance. Developing an AI-based health model.' },
  { 'f': 'Ezenwa', 'l': 'Onyeama', 'm': 'Graphic Design', 'g': 3.45, 's': 'Active', 'a': 91, 'n': 'Accomplished in interface motion design. High vector rendering skill.' },
  { 'f': 'Folorunsho', 'l': 'Alakija', 'm': 'Business Administration', 'g': 3.78, 's': 'Active', 'a': 96, 'n': 'Brilliant student with distinct corporate finance capabilities.' },
  { 'f': 'Nuhu', 'l': 'Ribadu', 'm': 'Data Analytics', 'g': 3.51, 's': 'Active', 'a': 90, 'n': 'Outstanding integrity and precision in tracking research logs.' },
  { 'f': 'Nkiru', 'l': 'Anumudu', 'm': 'Mechanical Engineering', 'g': 3.30, 's': 'Active', 'a': 90, 'n': 'Strong CAD layouts designer. Excels in material stress analysis.' },
  { 'f': 'Wole', 'l': 'Soyinka', 'm': 'Biological Sciences', 'g': 3.88, 's': 'Active', 'a': 98, 'n': 'Highly academic. Writes beautiful research papers on ecology.' },
  { 'f': 'Obafemi', 'l': 'Awolowo', 'm': 'Computer Science', 'g': 3.95, 's': 'Active', 'a': 99, 'n': 'Exceptional systems architect. Highly active in network security.' }
]

L400_COHORT = [
  { 'f': 'Funmilayo', 'l': 'Bello', 'm': 'Business Administration', 'g': 3.65, 's': 'Graduated', 'a': 94, 'n': 'Successfully graduated. Incoming management trainee at Access Bank.' },
  { 'f': 'Femi', 'l': 'Otedola', 'm': 'Electrical Engineering', 'g': 3.55, 's': 'Graduated', 'a': 93, 'n': 'Graduated with high honors. Highly skilled in power distribution systems.' },
  { 'f': 'Aliko', 'l': 'Dangote', 'm': 'Business Administration', 'g': 3.90, 's': 'Graduated', 'a': 98, 'n': 'Exceptional business intelligence and leadership. Top of his graduating class.' },
  { 'f': 'Tony', 'l': 'Elumelu', 'm': 'Computer Science', 'g': 3.81, 's': 'Graduated', 'a': 96, 'n': 'Graduated with top marks. Entrepreneurial leader in tech.' },
  { 'f': 'Chimamanda', 'l': 'Adichie', 'm': 'Biological Sciences', 'g': 3.75, 's': 'Graduated', 'a': 95, 'n': 'Outstanding bio-researcher. Pursuing postgraduate studies.' },
  { 'f': 'Herbert', 'l': 'Wigwe', 'm': 'Data Analytics', 'g': 3.88, 's': 'Graduated', 'a': 97, 'n': 'Excellent parsing of financial statements. Outstanding thesis.' },
  { 'f': 'Genevieve', 'l': 'Nnaji', 'm': 'Graphic Design', 'g': 3.62, 's': 'Graduated', 'a': 92, 'n': 'Stunning user-interface final year project. Highly creative.' },
  { 'f': 'Mike', 'l': 'Adenuga', 'm': 'Mechanical Engineering', 'g': 3.45, 's': 'Graduated', 'a': 91, 'n': 'Reliable engineering designer. Acquired telecom operations contract job.' },
  { 'f': 'Ngozi', 'l': 'Okonjo', 'm': 'Business Administration', 'g': 3.92, 's': 'Graduated', 'a': 99, 'n': 'Mastery of macroeconomics. Set for direct entry fully funded PhD.' },
  { 'f': 'Jim', 'l': 'Ovia', 'm': 'Computer Science', 'g': 3.74, 's': 'Active', 'a': 96, 'n': 'Focus on enterprise banking tech. Exceptional coding performance.' },
  { 'f': 'Bianca', 'l': 'Ojukwu', 'm': 'Biological Sciences', 'g': 3.35, 's': 'Active', 'a': 90, 'n': 'Completing thesis on biological diversity. Diligent researcher.' },
  { 'f': 'Donald', 'l': 'Duke', 'm': 'Business Administration', 'g': 3.42, 's': 'Active', 'a': 91, 'n': 'Excellent verbal presentation and community coordination skills.' },
  { 'f': 'Stella', 'l': 'Oduah', 'm': 'Data Analytics', 'g': 2.10, 's': 'Suspended', 'a': 39, 'n': 'Suspended due to extended non-attendance. Project incomplete.' },
  { 'f': 'Atiku', 'l': 'Abubakar', 'm': 'Mechanical Engineering', 'g': 3.15, 's': 'Active', 'a': 87, 'n': 'Shows good design in fluid mechanics final model setups.' },
  { 'f': 'Bola', 'l': 'Tinubu', 'm': 'Electrical Engineering', 'g': 3.10, 's': 'Active', 'a': 86, 'n': 'Strong coordination in research projects. Enthusiastic leader.' },
  { 'f': 'Peter', 'l': 'Obi', 'm': 'Business Administration', 'g': 3.86, 's': 'Active', 'a': 98, 'n': 'Analytical and detail-oriented. Thesis focuses on national financial indices.' },
  { 'f': 'Nnamdi', 'l': 'Kanu', 'm': 'Biological Sciences', 'g': 3.20, 's': 'Active', 'a': 88, 'n': 'Diligent researcher focusing on environmental microbiology.' },
  { 'f': 'Yakubu', 'l': 'Gowon', 'm': 'Computer Science', 'g': 3.25, 's': 'Active', 'a': 89, 'n': 'Developing decentralized record systems for higher education.' },
  { 'f': 'Margaret', 'l': 'Ekpo', 'm': 'Graphic Design', 'g': 3.60, 's': 'Active', 'a': 94, 'n': 'Beautiful editorial layouts. Focused and very dedicated.' },
  { 'f': 'Gani', 'l': 'Fawehinmi', 'm': 'Mechanical Engineering', 'g': 3.79, 's': 'Active', 'a': 97, 'n': 'Pristine theoretical mechanics and fluid mechanics scoring.' }
]

def expand_cohort_to_db(cohort, level):
    for index, item in enumerate(cohort):
        seq = str(index + 1).zfill(3)
        shorthand = MAJOR_SHORTHAND.get(item['m'], 'GEN')
        year_prefix = 2026 - (level // 100)
        roll_number = f"{shorthand}-{year_prefix}-{seq}"
        id = f"stud-{level}-{seq}"
        
        email_prefix = f"{item['f'][0].lower()}.{item['l'].lower()}"
        email = f"{email_prefix}@unilag.edu.ng"
        
        base_age = 16 + (level // 100)
        age = base_age + (index % 3)
        
        avatar_color = AVATAR_COLORS[index % len(AVATAR_COLORS)]
        
        mid_index = str(703 + (index * 7) % 200)
        last_part = str(1000 + (index * 9) % 9000)
        phone = f"+234 {mid_index} {index * 812 % 1000} {last_part}"
        
        enrollment_date = f"{year_prefix}-09-01"

        db_student = Student(
            id=id,
            roll_number=roll_number,
            first_name=item['f'],
            last_name=item['l'],
            email=email,
            phone=phone,
            age=age,
            major=item['m'],
            gpa=item['g'],
            status=item['s'],
            enrollment_date=enrollment_date,
            avatar_color=avatar_color,
            attendance=item['a'],
            notes=item['n'],
            level=level
        )
        db.session.add(db_student)

def seed_database():
    """Drops and seeds database tables on launch ensure clean exact numbers."""
    db.drop_all()
    db.create_all()
    
    # Check if we need to seed the default Registrar user
    if User.query.first() is None:
        demo_user = User(
            email="admin@unilag.edu.ng", 
            name="Academic Registrar", 
            role="Academic Registrar"
        )
        demo_user.set_password("password")
        db.session.add(demo_user)
        
    # Seed cohorts
    expand_cohort_to_db(L100_COHORT, 100)
    expand_cohort_to_db(L200_COHORT, 200)
    expand_cohort_to_db(L300_COHORT, 300)
    expand_cohort_to_db(L400_COHORT, 400)
    
    # Seed initial Activity Logs
    log1 = ActivityLog(action="Student Added", details="Academic profile generated for Ngozi Okonjo in 400L class.", timestamp=datetime.utcnow())
    log2 = ActivityLog(action="Student Updated", details="Updated academic matrix fields of Chidi Benson.", timestamp=datetime.utcnow())
    log3 = ActivityLog(action="Record Exported", details="All 80 level cohort directories exported as dynamic archive package.", timestamp=datetime.utcnow())
    db.session.add_all([log1, log2, log3])
    
    db.session.commit()

# Setup system within application context
with app.app_context():
    seed_database()

# ==========================================
# CENTRAL ROUTING API ENDPOINTS
# ==========================================

@app.route('/api/students', methods=['GET'])
def get_students():
    """Fetch all students from the SQLite database."""
    try:
        students = Student.query.order_by(Student.last_name.asc()).all()
        return jsonify([s.to_dict() for s in students]), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route('/api/students', methods=['POST'])
def create_student():
    """Register a new student in the database."""
    try:
        data = request.json or {}
        
        # Validation layer
        required = ['firstName', 'lastName', 'email', 'level', 'major']
        for field in required:
            if field not in data or not str(data[field]).strip():
                return jsonify({"error": f"Field '{field}' is required"}), 400
                
        level = int(data['level'])
        major = data['major']
        
        # Generate random unique id & roll number code
        seq = str(random.randint(100, 999))
        year_prefix = 2026 - (level // 100)
        shorthand = MAJOR_SHORTHAND.get(major, 'GEN')
        roll_number = f"{shorthand}-{year_prefix}-{seq}"
        id = f"stud-{level}-{seq}"
        
        # Fallback fields
        avatar_color = random.choice(AVATAR_COLORS)
        enrollment_date = data.get('enrollmentDate') or f"{year_prefix}-09-01"
        
        new_student = Student(
            id=id,
            roll_number=roll_number,
            first_name=data['firstName'].strip(),
            last_name=data['lastName'].strip(),
            email=data['email'].strip(),
            phone=data.get('phone', '').strip(),
            age=int(data.get('age', 18)),
            major=major,
            gpa=float(data.get('gpa', 0.0)),
            status=data.get('status', 'Active'),
            enrollment_date=enrollment_date,
            avatar_color=avatar_color,
            attendance=int(data.get('attendance', 100)),
            notes=data.get('notes', '').strip(),
            level=level
        )
        
        db.session.add(new_student)
        
        # Record event in activity audit
        audit = ActivityLog(
            action="Student Added",
            details=f"Academic profile created for {new_student.first_name} {new_student.last_name} in {level} Level."
        )
        db.session.add(audit)
        
        db.session.commit()
        return jsonify(new_student.to_dict()), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({"error": str(e)}), 500


@app.route('/api/students/<string:student_id>', methods=['PUT'])
def update_student(student_id):
    """Modify details of an existing student."""
    try:
        data = request.json or {}
        student = Student.query.get(student_id)
        if not student:
            return jsonify({"error": "Student record not found"}), 404
            
        # Update details
        if 'firstName' in data: student.first_name = data['firstName'].strip()
        if 'lastName' in data: student.last_name = data['lastName'].strip()
        if 'email' in data: student.email = data['email'].strip()
        if 'phone' in data: student.phone = data['phone'].strip()
        if 'age' in data: student.age = int(data['age'])
        if 'major' in data: student.major = data['major']
        if 'gpa' in data: student.gpa = float(data['gpa'])
        if 'status' in data: student.status = data['status']
        if 'attendance' in data: student.attendance = int(data['attendance'])
        if 'notes' in data: student.notes = data['notes'].strip()
        if 'level' in data: student.level = int(data['level'])
        
        # Log event audit
        audit = ActivityLog(
            action="Student Updated",
            details=f"Modified registration parameters of {student.first_name} {student.last_name} ({student.roll_number})."
        )
        db.session.add(audit)
        
        db.session.commit()
        return jsonify(student.to_dict()), 200
    except Exception as e:
        db.session.rollback()
        return jsonify({"error": str(e)}), 500


@app.route('/api/students/<string:student_id>', methods=['DELETE'])
def delete_student(student_id):
    """Erase a student file from the roster."""
    try:
        student = Student.query.get(student_id)
        if not student:
            return jsonify({"error": "Student record not found"}), 404
            
        # Save details before deletion
        full_name = f"{student.first_name} {student.last_name}"
        roll_num = student.roll_number
        
        db.session.delete(student)
        
        # Audit log creation
        audit = ActivityLog(
            action="Student Deleted",
            details=f"Removed student dossier of {full_name} ({roll_num}) permanently."
        )
        db.session.add(audit)
        
        db.session.commit()
        return jsonify({"success": True}), 200
    except Exception as e:
        db.session.rollback()
        return jsonify({"error": str(e)}), 500


@app.route('/api/activities', methods=['GET'])
def get_activities():
    """Fetch audit log registers from SQLite database."""
    try:
        logs = ActivityLog.query.order_by(ActivityLog.timestamp.desc()).limit(30).all()
        return jsonify([log.to_dict() for log in logs]), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route('/api/activities', methods=['POST'])
def add_activity():
    """Add manual activity logs."""
    try:
        data = request.json or {}
        action = data.get('action')
        details = data.get('details')
        if not action or not details:
            return jsonify({"error": "action and details parameters required"}), 400
            
        log = ActivityLog(action=action, details=details)
        db.session.add(log)
        db.session.commit()
        return jsonify(log.to_dict()), 201
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route('/api/activities', methods=['DELETE'])
def clear_activities():
    """Purge activity log audits."""
    try:
        db.session.query(ActivityLog).delete()
        db.session.commit()
        return jsonify({"success": True}), 205
    except Exception as e:
        return jsonify({"error": str(e)}), 500


if __name__ == '__main__':
    # Internal port 5000 is proxied securely through server.ts on port 3000
    app.run(host='0.0.0.0', port=5000, debug=True)

import express from "express";
import path from "path";
import http from "http";
import fs from "fs";
import { spawn, execSync } from "child_process";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Database cohort definitions mapped exactly from University of Lagos specifications
  const MAJOR_SHORTHAND: Record<string, string> = {
    'Computer Science': 'CS',
    'Data Analytics': 'DA',
    'Mechanical Engineering': 'ME',
    'Business Administration': 'BA',
    'Graphic Design': 'GD',
    'Biological Sciences': 'BS',
    'Electrical Engineering': 'EE'
  };

  const AVATAR_COLORS = [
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
  ];

  const L100_COHORT = [
    { f: 'Chinonso', l: 'Okafor', m: 'Computer Science', g: 3.85, s: 'Active', a: 96, n: 'Exceptional performance in introductory coursework. Promising coder.' },
    { f: 'Ibrahim', l: 'Musa', m: 'Graphic Design', g: 2.84, s: 'Active', a: 78, n: 'Shows excellent creative visual thinking. Needs to raise graphic history scores.' },
    { f: 'Kelechi', l: 'Elueme', m: 'Data Analytics', g: 3.45, s: 'Active', a: 92, n: 'Strong mathematical modeling foundations. Highly attentive.' },
    { f: 'Zainab', l: 'Alao', m: 'Biological Sciences', g: 3.10, s: 'Active', a: 88, n: 'Outstanding performance in chemistry lab practicals.' },
    { f: 'Oluwaseun', l: 'Adesina', m: 'Electrical Engineering', g: 3.62, s: 'Active', a: 95, n: 'Pristine circuit design projects. Consistently asks insightful questions.' },
    { f: 'Adaobi', l: 'Okeke', m: 'Computer Science', g: 3.90, s: 'Active', a: 97, n: 'Top performer in web design fundamentals. Very methodical.' },
    { f: 'Tunde', l: 'Bakare', m: 'Business Administration', g: 2.95, s: 'Active', a: 80, n: 'Exhibits robust leadership skills during study seminars.' },
    { f: 'Ngozi', l: 'Opara', m: 'Biological Sciences', g: 3.55, s: 'Active', a: 94, n: 'Methodical approaches to microbiology. Highly persistent.' },
    { f: 'Emeka', l: 'Nwosu', m: 'Mechanical Engineering', g: 3.20, s: 'Active', a: 86, n: 'Keen practical interest in metal fabrication and drafts.' },
    { f: 'Fatimah', l: 'Bello', m: 'Data Analytics', g: 3.75, s: 'Active', a: 93, n: 'Analytical solver. Excel spreadsheets design work is outstanding.' },
    { f: 'Chidi', l: 'Benson', m: 'Computer Science', g: 1.85, s: 'Suspended', a: 34, n: 'Currently suspended for skipping core semesters and non-compliance.' },
    { f: 'Yetunde', l: 'Yusuf', m: 'Graphic Design', g: 3.40, s: 'Active', a: 90, n: 'Great typography styling sense. Hard-working and team player.' },
    { f: 'Chijioke', l: 'Obi', m: 'Business Administration', g: 3.15, s: 'Active', a: 89, n: 'Demonstrates keen entrepreneurial thinking during case reviews.' },
    { f: 'Halima', l: 'Dantata', m: 'Biological Sciences', g: 3.68, s: 'Active', a: 96, n: 'Brilliant student with analytical research output. High potential.' },
    { f: 'Segun', l: 'Awolowo', m: 'Electrical Engineering', g: 2.75, s: 'Active', a: 82, n: 'Active class participations; working on mathematical derivations.' },
    { f: 'Amarachi', l: 'Nze', m: 'Data Analytics', g: 3.80, s: 'Active', a: 98, n: 'Pioneered several algorithmic charts in statistics. Excellent grade.' },
    { f: 'Yusuf', l: 'Lawal', m: 'Mechanical Engineering', g: 3.12, s: 'Active', a: 85, n: 'Highly disciplined. Shows promising structural engineering drafts.' },
    { f: 'Blessing', l: 'Idoko', m: 'Computer Science', g: 3.50, s: 'Active', a: 92, n: 'Remarkable research in computer networks basics. Detail-oriented.' },
    { f: 'Temitope', l: 'Soyinka', m: 'Graphic Design', g: 3.33, s: 'Active', a: 88, n: 'Exceptional logo branding sketches. Consistently reliable.' },
    { f: 'Olanrewaju', l: 'Jinadu', m: 'Business Administration', g: 3.02, s: 'Active', a: 87, n: 'Solid understanding of modern business models and microeconomics.' }
  ];

  const L200_COHORT = [
    { f: 'Babajide', l: 'Adeniran', m: 'Data Analytics', g: 3.92, s: 'Active', a: 98, n: 'Oustanding research in SQL queries. Leads the level cohort.' },
    { f: 'Chioma', l: 'Nwachukwu', m: 'Computer Science', g: 3.78, s: 'Active', a: 92, n: 'Exceptional builder, co-organized local campus code-jam.' },
    { f: 'Amara', l: 'Chidi', m: 'Mechanical Engineering', g: 3.12, s: 'Active', a: 85, n: 'Passionate about engine thermodynamics and mechanical fittings.' },
    { f: 'Aisha', l: 'YarAdua', m: 'Biological Sciences', g: 3.42, s: 'Active', a: 90, n: 'Very strong performance in genetics and organic chemistry reports.' },
    { f: 'Olumide', l: 'Balogun', m: 'Business Administration', g: 2.15, s: 'Suspended', a: 45, n: 'Suspension status due to exam infractions. Counselor-reviewed files.' },
    { f: 'Chinedu', l: 'Achebe', m: 'Electrical Engineering', g: 3.54, s: 'Active', a: 93, n: 'Promising work with microprocessor modeling and digital systems.' },
    { f: 'Funmi', l: 'Alakija', m: 'Graphic Design', g: 3.65, s: 'Active', a: 94, n: 'Creative coordinator for level art exhibition. Talented illustrator.' },
    { f: 'Abubakar', l: 'Sani', m: 'Computer Science', g: 2.88, s: 'Active', a: 81, n: 'Dynamic software builder. Gaining strength in data structures.' },
    { f: 'Ebuka', l: 'Ezenwa', m: 'Mechanical Engineering', g: 3.10, s: 'Active', a: 87, n: 'Great teamwork output in thermal power lab assessments.' },
    { f: 'Bose', l: 'Olorunsola', m: 'Business Administration', g: 3.35, s: 'Active', a: 91, n: 'Adept in commercial law assignments and case studies.' },
    { f: 'Damilola', l: 'Okupe', m: 'Biological Sciences', g: 3.28, s: 'Active', a: 86, n: 'Highly analytical mindset, strong biology portfolio.' },
    { f: 'Nneka', l: 'Egwu', m: 'Data Analytics', g: 3.72, s: 'Active', a: 95, n: 'Exceptional parsing speed, very active in data analytics hub.' },
    { f: 'Tokunbo', l: 'Abiola', m: 'Electrical Engineering', g: 3.01, s: 'Active', a: 84, n: 'Good grasp in circuits theory. Working on power simulation grades.' },
    { f: 'Bashir', l: 'Aminu', m: 'Computer Science', g: 3.48, s: 'Active', a: 91, n: 'Capable system administrator with high interest in Linux systems.' },
    { f: 'Ifeoma', l: 'Anyanwu', m: 'Graphic Design', g: 3.52, s: 'Active', a: 92, n: 'Exhibits sharp composition and modern web interface design.' },
    { f: 'Kolawole', l: 'Davies', m: 'Business Administration', g: 2.92, s: 'Active', a: 83, n: 'Passionate about marketing strategies. Practical thinker.' },
    { f: 'Maryam', l: 'Dangote', m: 'Data Analytics', g: 3.84, s: 'Active', a: 97, n: 'Stunning predictive charts. Shows top quantitative ability.' },
    { f: 'Chukwudi', l: 'Soludo', m: 'Mechanical Engineering', g: 3.60, s: 'Active', a: 94, n: 'Brilliant kinematics homework results. Enthusiastic and precise.' },
    { f: 'Ronke', l: 'Odumosu', m: 'Biological Sciences', g: 3.19, s: 'Active', a: 88, n: 'Maintains balanced performance across cell biology courses.' },
    { f: 'Gboyega', l: 'Oyetola', m: 'Computer Science', g: 3.56, s: 'Active', a: 93, n: 'Reliable systems coder. Active participant in software labs.' }
  ];

  const L300_COHORT = [
    { f: 'Dayo', l: 'Ojelabi', m: 'Computer Science', g: 3.71, s: 'Active', a: 95, n: 'Outstanding progress in compiler design and cloud applications.' },
    { f: 'Kemi', l: 'Adeosun', m: 'Business Administration', g: 3.66, s: 'Active', a: 94, n: 'Remarkable research in micro-finance models. Level cohort leader.' },
    { f: 'Tochukwu', l: 'Eze', m: 'Mechanical Engineering', g: 3.25, s: 'Active', a: 89, n: 'Strong mechanical design skills. Very reliable in machine drawings.' },
    { f: 'Sadiya', l: 'Farouq', m: 'Biological Sciences', g: 3.52, s: 'Active', a: 91, n: 'High marks in genetics and microbiology laboratory work.' },
    { f: 'Kayode', l: 'Fayemi', m: 'Electrical Engineering', g: 3.09, s: 'Active', a: 86, n: 'Excellent understanding of control systems and signal processing.' },
    { f: 'Uche', l: 'Uzodinma', m: 'Data Analytics', g: 3.82, s: 'Active', a: 96, n: 'Fascinated by predictive science algorithms. Highly disciplined.' },
    { f: 'Funlayo', l: 'Ransome', m: 'Graphic Design', g: 3.58, s: 'Active', a: 93, n: 'Distinctive artistic expression and professional typography styling.' },
    { f: 'Bello', l: 'Masari', m: 'Computer Science', g: 1.95, s: 'Suspended', a: 42, n: 'Awaiting disciplinary hearing for persistent unexplained academic absence.' },
    { f: 'Tariye', l: 'Gbadamosi', m: 'Mechanical Engineering', g: 3.19, s: 'Active', a: 88, n: 'Committed and focus-driven. Good research insights into fluid dynamics.' },
    { f: 'Ogechi', l: 'Onuoha', m: 'Business Administration', g: 3.32, s: 'Active', a: 91, n: 'Shows great talent in brand management and strategic evaluations.' },
    { f: 'Nasir', l: 'ElRufai', m: 'Biological Sciences', g: 3.45, s: 'Active', a: 92, n: 'Solid expertise in research surveys. Delivers concise reports.' },
    { f: 'Gladys', l: 'Asaku', m: 'Data Analytics', g: 3.63, s: 'Active', a: 93, n: 'Strong predictive modeling layouts. Shows keen attention to database sanity.' },
    { f: 'Dele', l: 'Alake', m: 'Electrical Engineering', g: 2.82, s: 'Active', a: 80, n: 'Practical engineering designer. Active in telecommunications lab.' },
    { f: 'Amina', l: 'Mohammed', m: 'Computer Science', g: 3.96, s: 'Active', a: 99, n: 'Flawless academic performance. Developing an AI-based health model.' },
    { f: 'Ezenwa', l: 'Onyeama', m: 'Graphic Design', g: 3.45, s: 'Active', a: 91, n: 'Accomplished in interface motion design. High vector rendering skill.' },
    { f: 'Folorunsho', l: 'Alakija', m: 'Business Administration', g: 3.78, s: 'Active', a: 96, n: 'Brilliant student with distinct corporate finance capabilities.' },
    { f: 'Nuhu', l: 'Ribadu', m: 'Data Analytics', g: 3.51, s: 'Active', a: 90, n: 'Outstanding integrity and precision in tracking research logs.' },
    { f: 'Nkiru', l: 'Anumudu', m: 'Mechanical Engineering', g: 3.30, s: 'Active', a: 90, n: 'Strong CAD layouts designer. Excels in material stress analysis.' },
    { f: 'Wole', l: 'Soyinka', m: 'Biological Sciences', g: 3.88, s: 'Active', a: 98, n: 'Highly academic. Writes beautiful research papers on ecology.' },
    { f: 'Obafemi', l: 'Awolowo', m: 'Computer Science', g: 3.95, s: 'Active', a: 99, n: 'Exceptional systems architect. Highly active in network security.' }
  ];

  const L400_COHORT = [
    { f: 'Funmilayo', l: 'Bello', m: 'Business Administration', g: 3.65, s: 'Graduated', a: 94, n: 'Successfully graduated. Incoming management trainee at Access Bank.' },
    { f: 'Femi', l: 'Otedola', m: 'Electrical Engineering', g: 3.55, s: 'Graduated', a: 93, n: 'Graduated with high honors. Highly skilled in power distribution systems.' },
    { f: 'Aliko', l: 'Dangote', m: 'Business Administration', g: 3.90, s: 'Graduated', a: 98, n: 'Exceptional business intelligence and leadership. Top of his graduating class.' },
    { f: 'Tony', l: 'Elumelu', m: 'Computer Science', g: 3.81, s: 'Graduated', a: 96, n: 'Graduated with top marks. Entrepreneurial leader in tech.' },
    { f: 'Chimamanda', l: 'Adichie', m: 'Biological Sciences', g: 3.75, s: 'Graduated', a: 95, n: 'Outstanding bio-researcher. Pursuing postgraduate studies.' },
    { f: 'Herbert', l: 'Wigwe', m: 'Data Analytics', g: 3.88, s: 'Graduated', a: 97, n: 'Excellent parsing of financial statements. Outstanding thesis.' },
    { f: 'Genevieve', l: 'Nnaji', m: 'Graphic Design', g: 3.62, s: 'Graduated', a: 92, n: 'Stunning user-interface final year project. Highly creative.' },
    { f: 'Mike', l: 'Adenuga', m: 'Mechanical Engineering', g: 3.45, s: 'Graduated', a: 91, n: 'Reliable engineering designer. Acquired telecom operations contract job.' },
    { f: 'Ngozi', l: 'Okonjo', m: 'Business Administration', g: 3.92, s: 'Graduated', a: 99, n: 'Mastery of macroeconomics. Set for direct entry fully funded PhD.' },
    { f: 'Jim', l: 'Ovia', m: 'Computer Science', g: 3.74, s: 'Active', a: 96, n: 'Focus on enterprise banking tech. Exceptional coding performance.' },
    { f: 'Bianca', l: 'Ojukwu', m: 'Biological Sciences', g: 3.35, s: 'Active', a: 90, n: 'Completing thesis on biological diversity. Diligent researcher.' },
    { f: 'Donald', l: 'Duke', m: 'Business Administration', g: 3.42, s: 'Active', a: 91, n: 'Excellent verbal presentation and community coordination skills.' },
    { f: 'Stella', l: 'Oduah', m: 'Data Analytics', g: 2.10, s: 'Suspended', a: 39, n: 'Suspended due to extended non-attendance. Project incomplete.' },
    { f: 'Atiku', l: 'Abubakar', m: 'Mechanical Engineering', g: 3.15, s: 'Active', a: 87, n: 'Shows good design in fluid mechanics final model setups.' },
    { f: 'Bola', l: 'Tinubu', m: 'Electrical Engineering', g: 3.10, s: 'Active', a: 86, n: 'Strong coordination in research projects. Enthusiastic leader.' },
    { f: 'Peter', l: 'Obi', m: 'Business Administration', g: 3.86, s: 'Active', a: 98, n: 'Analytical and detail-oriented. Thesis focuses on national financial indices.' },
    { f: 'Nnamdi', l: 'Kanu', m: 'Biological Sciences', g: 3.20, s: 'Active', a: 88, n: 'Diligent researcher focusing on environmental microbiology.' },
    { f: 'Yakubu', l: 'Gowon', m: 'Computer Science', g: 3.25, s: 'Active', a: 89, n: 'Developing decentralized record systems for higher education.' },
    { f: 'Margaret', l: 'Ekpo', m: 'Graphic Design', g: 3.60, s: 'Active', a: 94, n: 'Beautiful editorial layouts. Focused and very dedicated.' },
    { f: 'Gani', l: 'Fawehinmi', m: 'Mechanical Engineering', g: 3.79, s: 'Active', a: 97, n: 'Pristine theoretical mechanics and fluid mechanics scoring.' }
  ];

  const DB_FILE = path.join(process.cwd(), "students_db.json");
  const ACTIVITY_FILE = path.join(process.cwd(), "activities_db.json");

  function initDatabase() {
    if (!fs.existsSync(DB_FILE)) {
      console.log("Database file not found, seeding 80 high-contrast student records...");
      const students: any[] = [];
      
      const expandCohort = (cohort: any[], level: number) => {
        cohort.forEach((item, index) => {
          const seq = String(index + 1).padStart(3, "0");
          const shorthand = MAJOR_SHORTHAND[item.m] || 'GEN';
          const year_prefix = 2026 - Math.floor(level / 100);
          const rollNumber = `${shorthand}-${year_prefix}-${seq}`;
          const id = `stud-${level}-${seq}`;
          
          const email_prefix = `${item.f[0].toLowerCase()}.${item.l.toLowerCase()}`;
          const email = `${email_prefix}@unilag.edu.ng`;
          
          const base_age = 16 + Math.floor(level / 100);
          const age = base_age + (index % 3);
          
          const avatarColor = AVATAR_COLORS[index % AVATAR_COLORS.length];
          
          const mid_index = String(703 + (index * 7) % 200);
          const last_part = String(1000 + (index * 9) % 9000);
          const phone = `+234 ${mid_index} ${index * 812 % 1000} ${last_part}`;
          
          const enrollmentDate = `${year_prefix}-09-01`;

          students.push({
            id,
            rollNumber,
            firstName: item.f,
            lastName: item.l,
            email,
            phone,
            age,
            major: item.m,
            gpa: item.g,
            status: item.s,
            enrollmentDate,
            avatarColor,
            attendance: item.a,
            notes: item.n,
            level
          });
        });
      };

      expandCohort(L100_COHORT, 100);
      expandCohort(L200_COHORT, 200);
      expandCohort(L300_COHORT, 300);
      expandCohort(L400_COHORT, 400);

      fs.writeFileSync(DB_FILE, JSON.stringify(students, null, 2), "utf8");
      console.log(`Node SQLite equivalence: Seeded exactly ${students.length} student files.`);
    }

    if (!fs.existsSync(ACTIVITY_FILE)) {
      const logs = [
        { id: 1, action: "Student Added", details: "Academic profile generated for Ngozi Okonjo in 400L class.", timestamp: new Date().toISOString() },
        { id: 2, action: "Student Updated", details: "Updated academic matrix fields of Chidi Benson.", timestamp: new Date().toISOString() },
        { id: 3, action: "Record Exported", details: "All 80 level cohort directories exported as dynamic archive package.", timestamp: new Date().toISOString() }
      ];
      fs.writeFileSync(ACTIVITY_FILE, JSON.stringify(logs, null, 2), "utf8");
    }
  }

  initDatabase();

  // Define Express DB API endpoints:
  app.get("/api/students", (req, res) => {
    try {
      const data = JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
      // Sort alphabetically by last name then first name
      data.sort((a: any, b: any) => {
        const ln = a.lastName.localeCompare(b.lastName);
        if (ln !== 0) return ln;
        return a.firstName.localeCompare(b.firstName);
      });
      res.json(data);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post("/api/students", (req, res) => {
    try {
      const students = JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
      const data = req.body || {};
      
      const required = ["firstName", "lastName", "email", "level", "major"];
      for (const field of required) {
        if (!data[field] || !String(data[field]).trim()) {
          return res.status(400).json({ error: `Field '${field}' is required` });
        }
      }

      const level = parseInt(data.level);
      const major = data.major;
      const seq = String(Math.floor(Math.random() * 900) + 100);
      const year_prefix = 2026 - Math.floor(level / 100);
      const shorthand = MAJOR_SHORTHAND[major] || 'GEN';
      const rollNumber = `${shorthand}-${year_prefix}-${seq}`;
      const id = `stud-${level}-${seq}`;

      const newStudent = {
        id,
        rollNumber,
        firstName: data.firstName.trim(),
        lastName: data.lastName.trim(),
        email: data.email.trim(),
        phone: (data.phone || "").trim(),
        age: parseInt(data.age || "18"),
        major,
        gpa: parseFloat(parseFloat(data.gpa || "0.0").toFixed(2)),
        status: data.status || "Active",
        enrollmentDate: data.enrollmentDate || `${year_prefix}-09-01`,
        avatarColor: data.avatarColor || AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)],
        attendance: parseInt(data.attendance || "100"),
        notes: (data.notes || "").trim(),
        level
      };

      students.push(newStudent);
      fs.writeFileSync(DB_FILE, JSON.stringify(students, null, 2), "utf8");

      // Log activity
      const logs = JSON.parse(fs.readFileSync(ACTIVITY_FILE, "utf8"));
      logs.unshift({
        id: Date.now(),
        action: "Student Added",
        details: `Academic profile created for ${newStudent.firstName} ${newStudent.lastName} in ${level} Level.`,
        timestamp: new Date().toISOString()
      });
      fs.writeFileSync(ACTIVITY_FILE, JSON.stringify(logs, null, 2), "utf8");

      res.status(201).json(newStudent);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.put("/api/students/:id", (req, res) => {
    try {
      const students = JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
      const id = req.params.id;
      const data = req.body || {};

      const idx = students.findIndex((s: any) => s.id === id);
      if (idx === -1) {
        return res.status(404).json({ error: "Student folder not found" });
      }

      const s = students[idx];
      students[idx] = {
        ...s,
        firstName: data.firstName !== undefined ? data.firstName.trim() : s.firstName,
        lastName: data.lastName !== undefined ? data.lastName.trim() : s.lastName,
        rollNumber: data.rollNumber !== undefined ? data.rollNumber.toUpperCase().trim() : s.rollNumber,
        email: data.email !== undefined ? data.email.trim() : s.email,
        phone: data.phone !== undefined ? data.phone.trim() : s.phone,
        age: data.age !== undefined ? parseInt(data.age) : s.age,
        major: data.major !== undefined ? data.major : s.major,
        gpa: data.gpa !== undefined ? parseFloat(parseFloat(data.gpa).toFixed(2)) : s.gpa,
        status: data.status !== undefined ? data.status : s.status,
        attendance: data.attendance !== undefined ? parseInt(data.attendance) : s.attendance,
        notes: data.notes !== undefined ? data.notes.trim() : s.notes,
        level: data.level !== undefined ? parseInt(data.level) : s.level
      };

      fs.writeFileSync(DB_FILE, JSON.stringify(students, null, 2), "utf8");

      const logs = JSON.parse(fs.readFileSync(ACTIVITY_FILE, "utf8"));
      logs.unshift({
        id: Date.now(),
        action: "Student Updated",
        details: `Academic matrix fields updated for ${students[idx].firstName} ${students[idx].lastName}.`,
        timestamp: new Date().toISOString()
      });
      fs.writeFileSync(ACTIVITY_FILE, JSON.stringify(logs, null, 2), "utf8");

      res.json(students[idx]);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.delete("/api/students/:id", (req, res) => {
    try {
      const students = JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
      const id = req.params.id;

      const idx = students.findIndex((s: any) => s.id === id);
      if (idx === -1) {
        return res.status(404).json({ error: "Student file not found" });
      }

      const s = students[idx];
      students.splice(idx, 1);
      fs.writeFileSync(DB_FILE, JSON.stringify(students, null, 2), "utf8");

      const logs = JSON.parse(fs.readFileSync(ACTIVITY_FILE, "utf8"));
      logs.unshift({
        id: Date.now(),
        action: "Student Deleted",
        details: `Successfully removed student file for ${s.firstName} ${s.lastName}`,
        timestamp: new Date().toISOString()
      });
      fs.writeFileSync(ACTIVITY_FILE, JSON.stringify(logs, null, 2), "utf8");

      res.json({ success: true });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.get("/api/activities", (req, res) => {
    try {
      const logs = JSON.parse(fs.readFileSync(ACTIVITY_FILE, "utf8"));
      res.json(logs);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post("/api/activities", (req, res) => {
    try {
      const logs = JSON.parse(fs.readFileSync(ACTIVITY_FILE, "utf8"));
      const data = req.body || {};
      const newLog = {
        id: Date.now(),
        action: data.action || 'Generic Audit',
        details: data.details || '',
        timestamp: new Date().toISOString()
      };
      logs.unshift(newLog);
      fs.writeFileSync(ACTIVITY_FILE, JSON.stringify(logs, null, 2), "utf8");
      res.status(201).json(newLog);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // 3. Mount Vite UI as middleware (development) or serve static compiler outputs (production)
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Unified Server Gateway] Running on ingress PORT ${PORT}`);
  });
}

startServer();

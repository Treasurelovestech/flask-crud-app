import { Student, StudentStatus } from './types';
export const MAJORS_LIST = [
  'Computer Science',
  'Data Analytics',
  'Mechanical Engineering',
  'Business Administration',
  'Graphic Design',
  'Biological Sciences',
  'Electrical Engineering'
];

export const AVATAR_COLORS = [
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

const MAJOR_SHORTHAND: Record<string, string> = {
  'Computer Science': 'CS',
  'Data Analytics': 'DA',
  'Mechanical Engineering': 'ME',
  'Business Administration': 'BA',
  'Graphic Design': 'GD',
  'Biological Sciences': 'BS',
  'Electrical Engineering': 'EE'
};

// Cohorts data definitions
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

// Helper to expand raw rows into complete Student objects
function buildStatus(statusStr: string): StudentStatus {
  if (statusStr === 'Suspended') return 'Suspended';
  if (statusStr === 'Graduated') return 'Graduated';
  return 'Active';
}

function expandCohort(cohort: typeof L100_COHORT, level: number): Student[] {
  return cohort.map((item, index) => {
    const seq = String(index + 1).padStart(3, '0');
    const shorthand = MAJOR_SHORTHAND[item.m] || 'GEN';
    
    // Generate deterministic values based on level
    const yearPrefix = 2026 - Math.floor(level / 100);
    const rollNumber = `${shorthand}-${yearPrefix}-${seq}`;
    const id = `stud-${level}-${seq}`;
    
    // Domain & Email
    const emailPrefix = `${item.f[0].toLowerCase()}.${item.l.toLowerCase()}`;
    const email = `${emailPrefix}@unilag.edu.ng`;
    
    // Age scaling
    const baseAge = 16 + Math.floor(level / 100);
    const age = baseAge + (index % 3);
    
    // Pick avatar color deterministically
    const avatarColor = AVATAR_COLORS[index % AVATAR_COLORS.length];
    
    // Dummy Nigerian Phone
    const midIndex = String(703 + (index * 7) % 200);
    const lastPart = String(1000 + (index * 9) % 9000);
    const phone = `+234 ${midIndex} ${index * 812 % 1000} ${lastPart}`;

    // Standard year matching format for date
    const enrollmentDate = `${yearPrefix}-09-01`;

    return {
      id,
      rollNumber,
      firstName: item.f,
      lastName: item.l,
      email,
      phone,
      age,
      major: item.m,
      gpa: item.g,
      status: buildStatus(item.s),
      enrollmentDate,
      avatarColor,
      attendance: item.a,
      notes: item.n,
      level
    };
  });
}

// Consolidate full list of 80 students (20 per level)
export const INITIAL_STUDENTS: Student[] = [
  ...expandCohort(L100_COHORT, 100),
  ...expandCohort(L200_COHORT, 200),
  ...expandCohort(L300_COHORT, 300),
  ...expandCohort(L400_COHORT, 400)
];

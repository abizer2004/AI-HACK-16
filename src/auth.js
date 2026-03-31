// ============================================================
// UniPortal — Authentication Module (localStorage-based)
// Simulates backend auth for hackathon demo
// ============================================================

const USERS_KEY = 'uniportal_users';
const SESSION_KEY = 'uniportal_session';

// ---------- Password Hashing (simple hash for demo) ----------
function simpleHash(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash).toString(16).padStart(8, '0');
}

// ---------- Initialize demo accounts ----------
function seedDemoAccounts() {
  const users = getUsers();
  const demoStudents = [
    {
      id: 'u001',
      name: 'Arjun Sharma',
      email: 'arjun@iitb.ac.in',
      password: simpleHash('password123'),
      role: 'student',
      avatar: 'AS',
      college: 'IIT Bombay — B.Tech CSE, Year 3',
      branch: 'Computer Science',
      cgpa: 8.7,
      skills: ['Python', 'Machine Learning', 'React', 'Node.js', 'SQL', 'TensorFlow'],
      bio: 'Passionate about AI/ML and building scalable systems. Looking for SDE/ML internships.',
      aiScore: 84,
      createdAt: Date.now(),
    },
    {
      id: 'u002',
      name: 'Priya Patel',
      email: 'priya@iitd.ac.in',
      password: simpleHash('password123'),
      role: 'student',
      avatar: 'PP',
      college: 'IIT Delhi — B.Tech AI & DS, Year 2',
      branch: 'AI & Data Science',
      cgpa: 9.1,
      skills: ['Python', 'TensorFlow', 'NLP', 'Data Analysis', 'Docker'],
      bio: 'AI enthusiast focused on NLP and deploying ML models in production.',
      aiScore: 79,
      createdAt: Date.now(),
    },
  ];

  const demoRecruiters = [
    {
      id: 'r001',
      name: 'Rajesh Kumar',
      email: 'recruiter@google.com',
      password: simpleHash('password123'),
      role: 'recruiter',
      avatar: 'RK',
      company: 'Google',
      designation: 'Talent Acquisition Lead',
      companyDomain: 'Technology',
      bio: 'Hiring top engineering talent for Google India.',
      createdAt: Date.now(),
    },
    {
      id: 'r002',
      name: 'Meera Singh',
      email: 'recruiter@microsoft.com',
      password: simpleHash('password123'),
      role: 'recruiter',
      avatar: 'MS',
      company: 'Microsoft',
      designation: 'University Recruiter',
      companyDomain: 'Technology',
      bio: 'Building diverse engineering teams at Microsoft.',
      createdAt: Date.now(),
    },
  ];

  const allDemo = [...demoStudents, ...demoRecruiters];
  let updated = false;

  allDemo.forEach(demo => {
    if (!users.find(u => u.email === demo.email)) {
      users.push(demo);
      updated = true;
    }
  });

  if (updated) {
    saveUsers(users);
  }
}

// ---------- Storage helpers ----------
function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function getSession() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY));
  } catch {
    return null;
  }
}

function saveSession(user) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
}

function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

// ---------- Public API ----------

export function initAuth() {
  seedDemoAccounts();
}

export function isLoggedIn() {
  return getSession() !== null;
}

export function getCurrentUser() {
  return getSession();
}

export function getUserRole() {
  const user = getSession();
  return user ? user.role : null;
}

export function login(email, password) {
  const users = getUsers();
  const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());

  if (!user) {
    return { success: false, error: 'No account found with this email address' };
  }

  if (user.password !== simpleHash(password)) {
    return { success: false, error: 'Incorrect password. Try again.' };
  }

  // Save session (exclude password)
  const { password: _, ...sessionData } = user;
  saveSession(sessionData);

  return { success: true, user: sessionData };
}

export function registerStudent({ name, email, password, college, branch, cgpa, skills }) {
  const users = getUsers();

  // Validation
  if (!name || !email || !password) {
    return { success: false, error: 'Please fill in all required fields' };
  }

  if (password.length < 6) {
    return { success: false, error: 'Password must be at least 6 characters' };
  }

  if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
    return { success: false, error: 'An account with this email already exists' };
  }

  const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  const user = {
    id: 'u' + Date.now(),
    name,
    email,
    password: simpleHash(password),
    role: 'student',
    avatar: initials,
    college: college || 'Not specified',
    branch: branch || 'Not specified',
    cgpa: parseFloat(cgpa) || 0,
    skills: skills ? skills.split(',').map(s => s.trim()).filter(Boolean) : [],
    bio: '',
    aiScore: Math.floor(Math.random() * 30) + 55,
    createdAt: Date.now(),
  };

  users.push(user);
  saveUsers(users);

  const { password: _, ...sessionData } = user;
  saveSession(sessionData);

  return { success: true, user: sessionData };
}

export function registerRecruiter({ name, email, password, company, designation, companyDomain }) {
  const users = getUsers();

  if (!name || !email || !password) {
    return { success: false, error: 'Please fill in all required fields' };
  }

  if (password.length < 6) {
    return { success: false, error: 'Password must be at least 6 characters' };
  }

  if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
    return { success: false, error: 'An account with this email already exists' };
  }

  const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  const user = {
    id: 'r' + Date.now(),
    name,
    email,
    password: simpleHash(password),
    role: 'recruiter',
    avatar: initials,
    company: company || 'Not specified',
    designation: designation || 'Not specified',
    companyDomain: companyDomain || 'Not specified',
    bio: '',
    createdAt: Date.now(),
  };

  users.push(user);
  saveUsers(users);

  const { password: _, ...sessionData } = user;
  saveSession(sessionData);

  return { success: true, user: sessionData };
}

export function logout() {
  clearSession();
}

export function updateProfile(updates) {
  const session = getSession();
  if (!session) return false;

  const users = getUsers();
  const idx = users.findIndex(u => u.id === session.id);
  if (idx === -1) return false;

  Object.assign(users[idx], updates);
  saveUsers(users);

  const { password: _, ...sessionData } = users[idx];
  saveSession(sessionData);
  return true;
}

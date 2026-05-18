const students = [

     {
    id: '1',
    name: 'Alex',
    studentId: '2024-01589',
    email: 'alex@university.edu',
    major: 'B.S. Computer Science',
    year: '3rd Year, 1st Semester',
    campus: 'Tel-U Jakarta',
    skills: ['TypeScript', 'Vite', 'HTML/CSS', 'Git', 'UI/UX']
  },
  {
    id: '2',
    name: 'Pram',
    studentId: '2023-04211',
    email: 'pram@university.edu',
    major: 'B.A. Data Science',
    year: '2nd Year, 2nd Semester',
    campus: 'Tel-U Bandung',
    skills: ['BOBOK', 'BOBOK', 'BOBOK', 'TIDUR']
  },
  {
    id: '3',
    name: 'Rozy',
    studentId: '2022-09876',
    email: 'rozayy@university.edu',
    major: 'B.Eng. Electrical Engineering',
    year: '4th Year, 1st Semester',
    campus: 'Tel-U Bandung',
    skills: ['C++', 'MATLAB', 'Arduino', 'Circuit Design', 'IoT']
  }
];

function renderList() {
  const grid = document.getElementById('student-grid');
  grid.innerHTML = students.map(s => `
    <div class="card" data-id="${s.id}">
      <div class="card-avatar">👤</div>
      <h2 class="card-name">${s.name}</h2>
      <p class="card-id">ID: ${s.studentId}</p>
      <p class="card-major">${s.major}</p>
    </div>
  `).join('');

  grid.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', () => {
      const id = card.getAttribute('data-id');
      const student = students.find(s => s.id === id);
      if (student) showDetail(student);
    });
  });
}

function showDetail(student) {
  document.getElementById('student-grid').classList.add('hidden');
  document.querySelector('.page-header p').classList.add('hidden');
  document.getElementById('back-btn').classList.remove('hidden');

  const detail = document.getElementById('student-detail');
  detail.innerHTML = `
    <div class="detail-header">
      <div class="detail-avatar">👨‍🎓</div>
      <h1 class="detail-name">${student.name}</h1>
      <p class="detail-title">${student.major} Student</p>
    </div>
    <div class="info-grid">
      ${infoRow('Student ID', student.studentId)}
      ${infoRow('Email', student.email)}
      ${infoRow('Year & Semester', student.year)}
      ${infoRow('Major', student.major)}
      ${infoRow('Campus', student.campus)}
    </div>
    <div class="skills">
      <h3>Skills & Interests</h3>
      <div class="tags">
        ${student.skills.map(skill => `<span class="tag">${skill}</span>`).join('')}
      </div>
    </div>
    <div class="actions">
      <button class="btn btn-primary" id="contact-btn">Contact Me</button>
      <button class="btn btn-secondary" id="cv-btn">Download CV</button>
    </div>
  `;
  detail.classList.remove('hidden');

  document.getElementById('contact-btn').addEventListener('click', () => alert('Contact form coming soon!'));
  document.getElementById('cv-btn').addEventListener('click', () => alert('CV download simulated!'));
}

function infoRow(label, value) {
  return `<div class="info-row"><span class="label">${label}</span><span class="value">${value}</span></div>`;
}

function showList() {
  document.getElementById('student-grid').classList.remove('hidden');
  document.querySelector('.page-header p').classList.remove('hidden');
  document.getElementById('back-btn').classList.add('hidden');
  document.getElementById('student-detail').classList.add('hidden');
}

document.getElementById('back-btn').addEventListener('click', showList);
document.addEventListener('DOMContentLoaded', renderList);
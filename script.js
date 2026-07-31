const courseData = [
  {
    id: 'python',
    title: 'Python Fundamentals',
    progress: 70,
    pdfs: [
      { title: 'Python Tutorial PDF', url: 'https://www.w3schools.com/python/' },
      { title: 'Python Exercises PDF', url: 'https://www.hackerrank.com/domains/python' }
    ],
    videos: [
      { title: 'Python Full Course', url: 'https://youtu.be/ix9cRaBkVe0?si=ZKS9O-tJxSC7AzRs' }
    ],
    icon: 'Py'
  },
  {
    id: 'numpy',
    title: 'NumPy',
    progress: 50,
    pdfs: [
      { title: 'NumPy Tutorial PDF', url: 'https://www.tutorialspoint.com/numpy/numpy_tutorial.pdf' },
      { title: 'NumPy Practice PDF', url: 'https://www.w3schools.com/python/numpy/numpy_exercises.asp' }
    ],
    videos: [
      { title: 'NumPy Full Course', url: 'https://youtu.be/p2k_9I4VGYs?si=AA3AIyX-9urBlqf5' }
    ],
    icon: 'Np'
  },
  {
    id: 'pandas',
    title: 'Pandas',
    progress: 40,
    pdfs: [
      { title: 'Pandas Tutorial PDF', url: 'https://www.geeksforgeeks.org/pandas/pandas-cheat-sheet/' },
      { title: 'Pandas Practice PDF', url: 'https://www.w3resource.com/python-exercises/pandas/index.php' }
    ],
    videos: [
      { title: 'Pandas Full Course', url: 'https://www.youtube.com/watch?v=brgzTJwHIKI' }
    ],
    icon: 'Pd'
  },
  {
    id: 'matplotlib',
    title: 'Matplotlib',
    progress: 30,
    pdfs: [
      { title: 'Matplotlib Tutorial PDF', url: 'https://www.tutorialspoint.com/matplotlib/matplotlib_tutorial.pdf' },
      { title: 'Matplotlib Practice PDF', url: 'https://www.scribd.com/document/910973442/Matplotlib-Practice-Questions' }
    ],
    videos: [
      { title: 'Matplotlib Full Course', url: 'https://youtu.be/c9vhHUGdav0?si=PuULIGDGUm__4ZlF' }
    ],
    icon: 'Mt'
  },
  {
    id: 'seaborn',
    title: 'Seaborn',
    progress: 20,
    pdfs: [
      { title: 'Seaborn Tutorial PDF', url: 'https://www.tutorialspoint.com/seaborn/seaborn_tutorial.pdf' },
      { title: 'Seaborn Practice PDF', url: 'https://raw.githubusercontent.com/Anthonyfergon/Seaborn/main/seaborn_guide.pdf' }
    ],
    videos: [
      { title: 'Seaborn Full Course', url: 'https://www.youtube.com/watch?v=5TrNuWkwf-M' }
    ],
    icon: 'Sb'
  },
  {
    id: 'sql',
    title: 'SQL',
    progress: 60,
    pdfs: [
      { title: 'SQL Tutorial PDF', url: 'https://www.tsql.info/pdf/sql.pdf' },
      { title: 'SQL Practice PDF', url: 'https://leetcode.com/problem-list/database/' }
    ],
    videos: [
      { title: 'SQL Full Course', url: 'https://youtu.be/5OdVJbNCSso?si=cdGObwV0lBvFjuHR' }
    ],
    icon: 'SQL'
  },
  {
    id: 'powerbi',
    title: 'Power BI',
    progress: 10,
    pdfs: [
      { title: 'Power BI Tutorial PDF', url: 'https://drive.google.com/file/d/1Mj_LRdhZJhoX5A6AxpT3wNDWtKqKB86c/view' },
      { title: 'Power BI Practice PDF', url: 'https://www.scribd.com/document/761983983/Practice-Workbook-Power-BI-Exercise' }
    ],
    videos: [
      { title: 'Power BI Full Course', url: 'https://youtu.be/9sEJclxSxFQ?si=CH2u-UshNnuctEUB' }
    ],
    icon: 'PB'
  },
  {
    id: 'excel',
    title: 'Excel',
    progress: 25,
    pdfs: [
      { title: 'Excel Tutorial PDF', url: 'https://media.geeksforgeeks.org/wp-content/uploads/20250106173425946154/Microsoft-Excel-Tutorial-2025-Updated.pdf' },
      { title: 'Excel Practice PDF', url: 'https://www.exceldemy.com/wp-content/uploads/2024/08/practice-exercises-with-solutions.pdf' }
    ],
    videos: [
      { title: 'MS-Excel Full Course', url: 'https://youtu.be/7QNgqq154gE?si=Rc2PntjvUcm_FGgU' }
    ],
    icon: 'XL'
  }
];

const themeToggle = document.getElementById('themeToggle');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');
const exploreBtn = document.getElementById('exploreBtn');
const courseGrid = document.getElementById('courseGrid');
const searchInput = document.getElementById('searchInput');
const totalCourses = document.getElementById('totalCourses');
const totalPdfs = document.getElementById('totalPdfs');
const totalVideos = document.getElementById('totalVideos');
const toastContainer = document.getElementById('toastContainer');
const resourceForm = document.getElementById('resourceForm');
const resourceCourse = document.getElementById('resourceCourse');
const resourceType = document.getElementById('resourceType');
const resourceTitle = document.getElementById('resourceTitle');
const resourceLink = document.getElementById('resourceLink');
const addResourceBtn = document.getElementById('addResourceBtn');

const STORAGE_KEYS = {
  theme: 'dashboardTheme',
  favorites: 'dashboardFavorites',
  addedResources: 'dashboardCustomResources'
};

let favorites = {}; 
let customResources = {};
let filteredCourses = [...courseData];

function getStoredTheme() {
  return localStorage.getItem(STORAGE_KEYS.theme) || 'dark';
}

function getStoredFavorites() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.favorites) || '{}');
}

function getStoredResources() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.addedResources) || '{}');
}

function saveFavorites() {
  localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favorites));
}

function saveCustomResources() {
  localStorage.setItem(STORAGE_KEYS.addedResources, JSON.stringify(customResources));
}

function setTheme(theme) {
  const body = document.documentElement;
  body.classList.toggle('light-theme', theme === 'light');
  localStorage.setItem(STORAGE_KEYS.theme, theme);
  const icon = themeToggle.querySelector('.theme-icon');
  icon.textContent = theme === 'light' ? '☀️' : '🌙';
}

function toggleFavorite(courseId) {
  favorites[courseId] = !favorites[courseId];
  saveFavorites();
  renderCourses(filteredCourses);
  showToast(favorites[courseId] ? 'Favorite saved' : 'Favorite removed');
}

function getCourseById(id) {
  return courseData.find(course => course.id === id);
}

function getCombinedResources(course) {
  const saved = customResources[course.id] || { pdfs: [], videos: [] };
  return {
    pdfs: [...course.pdfs, ...saved.pdfs],
    videos: [...course.videos, ...saved.videos]
  };
}

function calculateTotals() {
  const courseCount = courseData.length;
  let pdfCount = 0;
  let videoCount = 0;

  courseData.forEach(course => {
    const resources = getCombinedResources(course);
    pdfCount += resources.pdfs.length;
    videoCount += resources.videos.length;
  });

  totalCourses.textContent = courseCount;
  totalPdfs.textContent = pdfCount;
  totalVideos.textContent = videoCount;
}

function copyText(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      showToast('Link copied successfully');
    }).catch(() => {
      fallbackCopyText(text);
    });
  } else {
    fallbackCopyText(text);
  }
}

function fallbackCopyText(text) {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'absolute';
  textarea.style.left = '-9999px';
  document.body.appendChild(textarea);
  textarea.select();
  try {
    const successful = document.execCommand('copy');
    showToast(successful ? 'Link copied successfully' : 'Unable to copy link');
  } catch (error) {
    showToast('Unable to copy link');
  }
  document.body.removeChild(textarea);
}

function openLink(url) {
  window.open(url, '_blank', 'noopener,noreferrer');
}

function deleteCustomResource(courseId, type, index) {
  if (!customResources[courseId]) return;
  customResources[courseId][type + 's'].splice(index, 1);
  saveCustomResources();
  calculateTotals();
  renderCourses(filteredCourses);
  showToast('Resource deleted');
}

function createResourceItem(item, type, courseId, isCustom, customIndex) {
  const wrapper = document.createElement('div');
  wrapper.className = 'resource-item';
  wrapper.innerHTML = `
    <div class="resource-meta">
      <strong>${item.title}</strong>
      <span>${type.toUpperCase()}</span>
    </div>
    <div class="resource-actions">
      <button type="button" class="copy-btn">Copy Link</button>
      <button type="button">Open ${type === 'pdf' ? 'PDF' : 'Video'}</button>
      ${isCustom ? '<button type="button" class="delete-btn">Delete</button>' : ''}
    </div>
  `;

  const buttons = wrapper.querySelectorAll('button');
  const [copyBtn, openBtn, deleteBtn] = buttons;

  copyBtn.addEventListener('click', () => copyText(item.url));
  openBtn.addEventListener('click', () => openLink(item.url));

  if (isCustom && deleteBtn) {
    deleteBtn.addEventListener('click', () => deleteCustomResource(courseId, type, customIndex));
  }

  return wrapper;
}

function renderCourses(coursesToRender) {
  courseGrid.innerHTML = '';

  coursesToRender.forEach(course => {
    const resources = getCombinedResources(course);

    const card = document.createElement('article');
    card.className = 'course-card';
    card.innerHTML = `
      <div class="card-header">
        <div class="course-icon">${course.icon}</div>
        <div style="flex:1; margin-left:1rem;">
          <h3 class="course-title">${course.title}</h3>
        </div>
        <button class="favorite-btn" aria-label="Toggle favorite">★</button>
      </div>
      <div class="progress-wrapper">
        <div class="progress-label">
          <span>Progress</span>
          <span>${course.progress}%</span>
        </div>
        <div class="progress-bar">
          <div class="progress-bar-fill" style="width: 0%;"></div>
        </div>
      </div>
      <div class="resource-list"></div>
    `;

    const favoriteBtn = card.querySelector('.favorite-btn');
    favoriteBtn.classList.toggle('active', favorites[course.id]);
    favoriteBtn.addEventListener('click', () => toggleFavorite(course.id));

    const fillBar = card.querySelector('.progress-bar-fill');
    requestAnimationFrame(() => {
      fillBar.style.width = `${course.progress}%`;
    });

    const resourceList = card.querySelector('.resource-list');
    const saved = customResources[course.id] || { pdfs: [], videos: [] };

    if (course.pdfs.length) {
      course.pdfs.forEach(pdf => resourceList.appendChild(createResourceItem(pdf, 'pdf', course.id, false)));
    }
    if (saved.pdfs.length) {
      saved.pdfs.forEach((pdf, index) => resourceList.appendChild(createResourceItem(pdf, 'pdf', course.id, true, index)));
    }
    if (course.videos.length) {
      course.videos.forEach(video => resourceList.appendChild(createResourceItem(video, 'video', course.id, false)));
    }
    if (saved.videos.length) {
      saved.videos.forEach((video, index) => resourceList.appendChild(createResourceItem(video, 'video', course.id, true, index)));
    }

    if (!resources.pdfs.length && !resources.videos.length) {
      resourceList.innerHTML = '<p style="color: var(--muted);">No saved resources yet.</p>';
    }

    courseGrid.appendChild(card);
  });
}

function filterCourses() {
  const query = searchInput.value.trim().toLowerCase();
  filteredCourses = courseData.filter(course => course.title.toLowerCase().includes(query));
  renderCourses(filteredCourses);
}

function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.setAttribute('role', 'status');
  toast.setAttribute('aria-live', 'polite');
  toast.textContent = message;
  toastContainer.appendChild(toast);

  requestAnimationFrame(() => toast.classList.add('show'));

  setTimeout(() => {
    toast.classList.remove('show');
    toast.classList.add('dismiss');
    toast.addEventListener('transitionend', () => toast.remove(), { once: true });
  }, 3200);
}

function populateCourseOptions() {
  resourceCourse.innerHTML = courseData.map(course => `<option value="${course.id}">${course.title}</option>`).join('');
}

function addResource(event) {
  event.preventDefault();
  const courseId = resourceCourse.value;
  const type = resourceType.value;
  const title = resourceTitle.value.trim();
  const link = resourceLink.value.trim();

  if (!title || !link) {
    showToast('Please complete all fields');
    return;
  }

  if (!customResources[courseId]) {
    customResources[courseId] = { pdfs: [], videos: [] };
  }

  customResources[courseId][type + 's'].push({ title, url: link });
  saveCustomResources();
  calculateTotals();
  renderCourses(filteredCourses);
  resourceForm.reset();
  showToast('Resource added');
}

function initTheme() {
  const currentTheme = getStoredTheme();
  setTheme(currentTheme);
}

function initStorage() {
  favorites = getStoredFavorites();
  customResources = getStoredResources();
}

function updateMobileMenuState() {
  const isOpen = navLinks.classList.contains('open');
  mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  mobileMenuBtn.textContent = isOpen ? '✕' : '☰';
}

function initEvents() {
  themeToggle.addEventListener('click', () => {
    const newTheme = document.documentElement.classList.contains('light-theme') ? 'dark' : 'light';
    setTheme(newTheme);
  });

  exploreBtn.addEventListener('click', () => {
    document.querySelector('#courses').scrollIntoView({ behavior: 'smooth' });
  });

  mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    updateMobileMenuState();
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
      navLinks.classList.remove('open');
      updateMobileMenuState();
    }
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.querySelectorAll('a').forEach(item => item.classList.remove('active'));
      link.classList.add('active');

      if (navLinks.classList.contains('open')) {
        navLinks.classList.remove('open');
        updateMobileMenuState();
      }
    });
  });

  searchInput.addEventListener('input', filterCourses);
  resourceForm.addEventListener('submit', addResource);
  addResourceBtn.addEventListener('click', () => {
    document.querySelector('#resources').scrollIntoView({ behavior: 'smooth' });
  });
}

function initRevealAnimations() {
  const revealItems = document.querySelectorAll('.reveal-card');
  if (!('IntersectionObserver' in window)) {
    revealItems.forEach(item => item.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      obs.unobserve(entry.target);
    });
  }, {
    rootMargin: '0px 0px -80px 0px',
    threshold: 0.15
  });

  revealItems.forEach(item => observer.observe(item));
}

function initializeApp() {
  initStorage();
  initTheme();
  populateCourseOptions();
  calculateTotals();
  renderCourses(filteredCourses);
  initEvents();
  initRevealAnimations();
}

initializeApp();

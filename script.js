// ============== MAIN SCRIPT ==============

// Load LocalStorage for theme preference
document.addEventListener('DOMContentLoaded', () => {
    loadTheme();
    setupEventListeners();
    loadFeaturedArticles();
});

// ============== THEME TOGGLE ==============
function loadTheme() {
    const theme = localStorage.getItem('theme') || 'light';
    if (theme === 'dark') {
        document.body.classList.add('dark-mode');
        updateThemeIcon();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
});

function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const isDarkMode = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    updateThemeIcon();
}

function updateThemeIcon() {
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        const isDarkMode = document.body.classList.contains('dark-mode');
        themeToggle.innerHTML = isDarkMode ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    }
}

// ============== NAVIGATION ==============
function setupEventListeners() {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Close menu when link is clicked
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });
}

// ============== SEARCH FUNCTIONALITY ==============
const diseasesDatabase = {
    infectious: [
        { name: 'Common Cold', icon: '🦠' },
        { name: 'Influenza (Flu)', icon: '🦠' },
        { name: 'COVID-19', icon: '🦠' },
        { name: 'Dengue Fever', icon: '🦠' },
        { name: 'Malaria', icon: '🦠' },
        { name: 'Typhoid', icon: '🦠' },
        { name: 'Measles', icon: '🦠' },
        { name: 'Chickenpox', icon: '🦠' }
    ],
    respiratory: [
        { name: 'Asthma', icon: '💨' },
        { name: 'Bronchitis', icon: '💨' },
        { name: 'Pneumonia', icon: '💨' },
        { name: 'Tuberculosis', icon: '💨' },
        { name: 'COPD', icon: '💨' }
    ],
    cardiac: [
        { name: 'Heart Attack', icon: '❤️' },
        { name: 'Angina', icon: '❤️' },
        { name: 'Hypertension', icon: '❤️' },
        { name: 'Arrhythmia', icon: '❤️' },
        { name: 'Heart Failure', icon: '❤️' }
    ],
    digestive: [
        { name: 'Acid Reflux', icon: '🍽️' },
        { name: 'Ulcer', icon: '🍽️' },
        { name: 'Crohn\'s Disease', icon: '🍽️' },
        { name: 'IBS', icon: '🍽️' }
    ],
    neurological: [
        { name: 'Migraine', icon: '🧠' },
        { name: 'Epilepsy', icon: '🧠' },
        { name: 'Alzheimer\'s', icon: '🧠' },
        { name: 'Parkinson\'s', icon: '🧠' }
    ],
    skin: [
        { name: 'Eczema', icon: '🧴' },
        { name: 'Psoriasis', icon: '🧴' },
        { name: 'Acne', icon: '🧴' },
        { name: 'Dermatitis', icon: '🧴' }
    ],
    mental: [
        { name: 'Depression', icon: '😔' },
        { name: 'Anxiety', icon: '😔' },
        { name: 'PTSD', icon: '😔' },
        { name: 'Schizophrenia', icon: '😔' }
    ]
};

const symptomDatabase = [
    'Fever', 'Headache', 'Cough', 'Sore Throat', 'Chest Pain',
    'Shortness of Breath', 'Fatigue', 'Dizziness', 'Nausea', 'Vomiting',
    'Diarrhea', 'Abdominal Pain', 'Back Pain', 'Joint Pain', 'Skin Rash',
    'Weight Loss', 'Weight Gain', 'Loss of Appetite', 'High Blood Pressure', 'Low Blood Pressure'
];

const articlesDatabase = [
    {
        id: 1,
        title: 'The Importance of Regular Exercise',
        category: 'fitness',
        icon: '🏃',
        content: 'Regular exercise helps improve cardiovascular health, mental well-being, and overall fitness.',
        date: '2024-01-15'
    },
    {
        id: 2,
        title: 'Balanced Nutrition for Better Health',
        category: 'nutrition',
        icon: '🥗',
        content: 'A balanced diet rich in nutrients is essential for optimal health and disease prevention.',
        date: '2024-01-14'
    },
    {
        id: 3,
        title: 'Mental Health Awareness',
        category: 'mental-health',
        icon: '🧠',
        content: 'Mental health is as important as physical health. Learn about managing stress and anxiety.',
        date: '2024-01-13'
    },
    {
        id: 4,
        title: 'COVID-19 Prevention Tips',
        category: 'disease-prevention',
        icon: '🛡️',
        content: 'Learn effective ways to prevent COVID-19 and other infectious diseases.',
        date: '2024-01-12'
    },
    {
        id: 5,
        title: 'CPR Training Basics',
        category: 'first-aid',
        icon: '🆘',
        content: 'Know how to perform CPR in emergency situations to save lives.',
        date: '2024-01-11'
    },
    {
        id: 6,
        title: 'AI in Healthcare',
        category: 'medical-technology',
        icon: '🤖',
        content: 'Artificial Intelligence is revolutionizing healthcare diagnostics and treatment.',
        date: '2024-01-10'
    },
    {
        id: 7,
        title: 'Sleep and Its Impact on Health',
        category: 'fitness',
        icon: '😴',
        content: 'Quality sleep is crucial for physical and mental health recovery.',
        date: '2024-01-09'
    },
    {
        id: 8,
        title: 'Immune System Boosters',
        category: 'nutrition',
        icon: '💪',
        content: 'Strengthen your immune system through proper nutrition and lifestyle.',
        date: '2024-01-08'
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.querySelector('.search-btn');

    if (searchInput && searchBtn) {
        searchBtn.addEventListener('click', performSearch);
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') performSearch();
        });
    }
});

function performSearch() {
    const query = document.getElementById('searchInput').value.toLowerCase().trim();
    const resultsContainer = document.getElementById('searchResults');

    if (!query) {
        resultsContainer.innerHTML = '';
        return;
    }

    let results = [];

    // Search in diseases
    Object.values(diseasesDatabase).forEach(category => {
        results = results.concat(
            category.filter(disease => disease.name.toLowerCase().includes(query))
        );
    });

    // Search in symptoms
    const symptoms = symptomDatabase.filter(symptom =>
        symptom.toLowerCase().includes(query)
    ).map(symptom => ({ name: symptom, icon: '🔍' }));

    // Search in articles
    const articles = articlesDatabase.filter(article =>
        article.title.toLowerCase().includes(query) ||
        article.content.toLowerCase().includes(query)
    );

    resultsContainer.innerHTML = '';

    if (results.length === 0 && symptoms.length === 0 && articles.length === 0) {
        resultsContainer.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--text-light);">No results found</p>';
        return;
    }

    // Display disease results
    results.forEach(result => {
        const card = document.createElement('div');
        card.className = 'search-result-item';
        card.innerHTML = `
            <h3>${result.icon} ${result.name}</h3>
            <p>Click to learn more about this disease</p>
        `;
        card.addEventListener('click', () => {
            alert(`Detailed information about ${result.name} would load here.`);
        });
        resultsContainer.appendChild(card);
    });

    // Display symptom results
    symptoms.forEach(symptom => {
        const card = document.createElement('div');
        card.className = 'search-result-item';
        card.innerHTML = `
            <h3>${symptom.icon} ${symptom.name}</h3>
            <p>Symptom information</p>
        `;
        resultsContainer.appendChild(card);
    });

    // Display article results
    articles.forEach(article => {
        const card = document.createElement('div');
        card.className = 'search-result-item';
        card.innerHTML = `
            <h3>${article.icon} ${article.title}</h3>
            <p>${article.content.substring(0, 60)}...</p>
        `;
        card.addEventListener('click', () => {
            window.location.href = 'articles.html';
        });
        resultsContainer.appendChild(card);
    });
}

// ============== FEATURED ARTICLES ==============
function loadFeaturedArticles() {
    const container = document.getElementById('featuredArticles');
    if (!container) return;

    const featured = articlesDatabase.slice(0, 3);

    container.innerHTML = featured.map(article => `
        <div class="article-card">
            <div class="article-image">${article.icon}</div>
            <div class="article-content">
                <span class="article-category">${article.category.replace('-', ' ').toUpperCase()}</span>
                <h3>${article.title}</h3>
                <p>${article.content}</p>
                <div class="article-meta">
                    <span>${new Date(article.date).toLocaleDateString()}</span>
                    <a href="articles.html">Read More →</a>
                </div>
            </div>
        </div>
    `).join('');
}

// ============== LOCALSTORAGE FUNCTIONS ==============
function saveToLocalStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

function getFromLocalStorage(key) {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
}

function addToSaved(item) {
    const saved = getFromLocalStorage('savedItems') || [];
    if (!saved.find(s => s.id === item.id)) {
        saved.push(item);
        saveToLocalStorage('savedItems', saved);
    }
}

// ============== UTILITY FUNCTIONS ==============
function formatDate(date) {
    return new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

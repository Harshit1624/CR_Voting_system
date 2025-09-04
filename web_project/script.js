// Sample data for candidates
const candidates = [
    {
        id: 1,
        name: "LALAN YADAV",
        party: "Section-A",
        photo: "1.jpg",
        votes: 0
    },
    {
        id: 2,
        name: "CHANDAN MAHATO",
        party: "Section-B",
        photo: "2.jpg",
        votes: 0
    },
    {
        id: 3,
        name: "MUNNA BHAIYA",
        party: "Section-C",
        photo: "3.jpg",
        votes: 0
    },
    {
        id: 4,
        name: "Emily Davis",
        party: "Section-D",
        photo: "https://randomuser.me/api/portraits/women/63.jpg",
        votes: 0
    }
];

// Sample data for registered voters (in a real app, this would be a database)
const registeredVoters = [
    {
        email: "voter@example.com",
        password: "password123",
        fullName: "Test Voter",
        idNumber: "123456789",
        dob: "1990-01-01",
        hasVoted: false
    }
];

// DOM Elements
const sections = {
    home: document.getElementById('home-section'),
    register: document.getElementById('register-section'),
    login: document.getElementById('login-section'),
    voting: document.getElementById('voting-section'),
    results: document.getElementById('results-section'),
    confirmation: document.getElementById('confirmation-section')
};

const navLinks = {
    home: document.getElementById('home-link'),
    register: document.getElementById('register-link'),
    login: document.getElementById('login-link'),
    results: document.getElementById('results-link')
};

const buttons = {
    register: document.getElementById('register-btn'),
    login: document.getElementById('login-btn'),
    submitVote: document.getElementById('submit-vote'),
    viewResults: document.getElementById('view-results')
};

const forms = {
    registration: document.getElementById('registration-form'),
    login: document.getElementById('login-form')
};

// State variables
let currentUser = null;
let selectedCandidate = null;

// Initialize the app
function init() {
    // Set up event listeners for navigation
    navLinks.home.addEventListener('click', () => showSection('home'));
    navLinks.register.addEventListener('click', () => showSection('register'));
    navLinks.login.addEventListener('click', () => showSection('login'));
    navLinks.results.addEventListener('click', () => {
        showSection('results');
        displayResults();
    });

    // Set up event listeners for buttons
    buttons.register.addEventListener('click', () => showSection('register'));
    buttons.login.addEventListener('click', () => showSection('login'));
    buttons.submitVote.addEventListener('click', submitVote);
    buttons.viewResults.addEventListener('click', () => {
        showSection('results');
        displayResults();
    });

    // Set up form submissions
    forms.registration.addEventListener('submit', handleRegistration);
    forms.login.addEventListener('submit', handleLogin);

    // Load candidates
    loadCandidates();

    // Show home section by default
    showSection('home');
}

// Show a specific section and hide others
function showSection(sectionName) {
    // Hide all sections first
    Object.values(sections).forEach(section => {
        section.classList.add('hidden');
    });

    // Show the requested section
    sections[sectionName].classList.remove('hidden');
}

// Handle voter registration
function handleRegistration(e) {
    e.preventDefault();

    const fullName = document.getElementById('full-name').value;
    const email = document.getElementById('email').value;
    const idNumber = document.getElementById('id-number').value;
    const dob = document.getElementById('dob').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirm-password').value;

    // Simple validation
    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
    }

    // Check if email already registered
    if (registeredVoters.some(voter => voter.email === email)) {
        alert("This email is already registered!");
        return;
    }

    // Add to registered voters (in a real app, this would be a database call)
    registeredVoters.push({
        email,
        password,
        fullName,
        idNumber,
        dob,
        hasVoted: false
    });

    alert("Registration successful! Please login to vote.");
    showSection('login');
}

// Handle voter login
function handleLogin(e) {
    e.preventDefault();

    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    // Find voter
    const voter = registeredVoters.find(v => v.email === email && v.password === password);

    if (!voter) {
        alert("Invalid email or password!");
        return;
    }

    if (voter.hasVoted) {
        alert("You have already voted!");
        showSection('results');
        displayResults();
        return;
    }

    // Set current user
    currentUser = voter;
    showSection('voting');
}

// Load candidates into the voting section
function loadCandidates() {
    const container = document.getElementById('candidates-container');
    container.innerHTML = '';

    candidates.forEach(candidate => {
        const card = document.createElement('div');
        card.className = 'candidate-card';
        card.dataset.id = candidate.id;
        
        card.innerHTML = `
            <img src="${candidate.photo}" alt="${candidate.name}" class="candidate-img">
            <h3 class="candidate-name">${candidate.name}</h3>
            <p class="candidate-party">${candidate.party}</p>
        `;

        card.addEventListener('click', () => selectCandidate(candidate.id));
        container.appendChild(card);
    });
}

// Select a candidate
function selectCandidate(candidateId) {
    // Deselect all candidates
    document.querySelectorAll('.candidate-card').forEach(card => {
        card.classList.remove('selected');
    });

    // Select the clicked candidate
    const selectedCard = document.querySelector(`.candidate-card[data-id="${candidateId}"]`);
    selectedCard.classList.add('selected');

    selectedCandidate = candidates.find(c => c.id === candidateId);
    buttons.submitVote.classList.remove('hidden');
}

// Submit vote
function submitVote() {
    if (!selectedCandidate) {
        alert("Please select a candidate first!");
        return;
    }

    // Record the vote (in a real app, this would be a database call)
    selectedCandidate.votes++;
    currentUser.hasVoted = true;

    // Show confirmation
    showSection('confirmation');
}

// Display election results
function displayResults() {
    // Update results table
    const table = document.getElementById('results-table');
    table.innerHTML = `
        <table>
            <thead>
                <tr>
                    <th>Candidate</th>
                    <th>Party</th>
                    <th>Votes</th>
                    <th>Percentage</th>
                </tr>
            </thead>
            <tbody id="results-body">
            </tbody>
        </table>
    `;

    const tbody = document.getElementById('results-body');
    const totalVotes = candidates.reduce((sum, candidate) => sum + candidate.votes, 0);

    candidates.forEach(candidate => {
        const percentage = totalVotes > 0 ? ((candidate.votes / totalVotes) * 100).toFixed(2) : 0;
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${candidate.name}</td>
            <td>${candidate.party}</td>
            <td>${candidate.votes}</td>
            <td>${percentage}%</td>
        `;
        tbody.appendChild(row);
    });

    // Update chart
    const ctx = document.getElementById('results-chart').getContext('2d');
    
    if (window.resultsChart) {
        window.resultsChart.destroy();
    }
    
    window.resultsChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: candidates.map(c => c.name),
            datasets: [{
                label: 'Votes',
                data: candidates.map(c => c.votes),
                backgroundColor: [
                    'rgba(54, 162, 235, 0.7)',
                    'rgba(255, 99, 132, 0.7)',
                    'rgba(75, 192, 192, 0.7)',
                    'rgba(153, 102, 255, 0.7)'
                ],
                borderColor: [
                    'rgba(54, 162, 235, 1)',
                    'rgba(255, 99, 132, 1)',
                    'rgba(75, 192, 192, 1)',
                    'rgba(153, 102, 255, 1)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

// Initialize the app when the DOM is loaded
document.addEventListener('DOMContentLoaded', init);
// Live Clock Function
setInterval(() => {
    const now = new Date();
    document.getElementById('clock').textContent = now.toLocaleTimeString();
}, 1000);
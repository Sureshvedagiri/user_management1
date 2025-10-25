// Data Storage
let users = [];
let currentProfile = null;
let filteredUsers = [];

// Avatar colors
const avatarColors = [
    '#5B7FFF', '#10B981', '#EF4444', '#F59E0B', '#8B5CF6', 
    '#EC4899', '#06B6D4', '#14B8A6', '#F97316', '#6366F1'
];

// Generate initials from name
function getInitials(firstName, lastName) {
    return (firstName.charAt(0) + lastName.charAt(0)).toUpperCase();
}

// Get avatar color based on name
function getAvatarColor(name) {
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
        hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    return avatarColors[Math.abs(hash) % avatarColors.length];
}

// Initialize app with sample data
function initializeApp() {
    // Check if data exists in browser memory
    if (users.length === 0) {
        // Add sample data
        users = [
            {
                id: 1,
                firstName: 'John',
                lastName: 'Doe',
                email: 'john.doe@example.com',
                phone: '+1 234 567 8900',
                role: 'Admin',
                status: 'Active',
                address: '123 Main Street, New York, NY 10001',
                yearOfBirth: '1990',
                gender: 'Male',
                altPhone: '',
                state: 'New York',
                pincode: '10001',
                country: 'USA',
                school: 'Harvard University',
                course: 'Computer Science',
                skills: 'JavaScript, React, Node.js',
                experience: '5 years at Google'
            },
            {
                id: 2,
                firstName: 'Jane',
                lastName: 'Smith',
                email: 'jane.smith@example.com',
                phone: '+1 234 567 8901',
                role: 'Manager',
                status: 'Active',
                address: '456 Oak Avenue, Los Angeles, CA 90001',
                yearOfBirth: '1988',
                gender: 'Female',
                altPhone: '+1 234 567 8999',
                state: 'California',
                pincode: '90001',
                country: 'USA',
                school: 'Stanford University',
                course: 'Business Administration',
                skills: 'Leadership, Project Management',
                experience: '8 years at Microsoft'
            },
            {
                id: 3,
                firstName: 'Michael',
                lastName: 'Johnson',
                email: 'michael.j@example.com',
                phone: '+1 234 567 8902',
                role: 'Developer',
                status: 'Active',
                address: '789 Pine Road, Chicago, IL 60601',
                yearOfBirth: '1992',
                gender: 'Male',
                altPhone: '',
                state: 'Illinois',
                pincode: '60601',
                country: 'USA',
                school: 'MIT',
                course: 'Software Engineering',
                skills: 'Python, Django, PostgreSQL',
                experience: '4 years at Amazon'
            },
            {
                id: 4,
                firstName: 'Emily',
                lastName: 'Brown',
                email: 'emily.brown@example.com',
                phone: '+1 234 567 8903',
                role: 'Designer',
                status: 'Inactive',
                address: '321 Maple Lane, Houston, TX 77001',
                yearOfBirth: '1995',
                gender: 'Female',
                altPhone: '+1 234 567 8888',
                state: 'Texas',
                pincode: '77001',
                country: 'USA',
                school: 'Rhode Island School of Design',
                course: 'Graphic Design',
                skills: 'Figma, Adobe XD, Photoshop',
                experience: '3 years at Apple'
            },
            {
                id: 5,
                firstName: 'David',
                lastName: 'Wilson',
                email: 'david.w@example.com',
                phone: '+1 234 567 8904',
                role: 'Developer',
                status: 'Active',
                address: '654 Elm Street, Phoenix, AZ 85001',
                yearOfBirth: '1991',
                gender: 'Male',
                altPhone: '',
                state: 'Arizona',
                pincode: '85001',
                country: 'USA',
                school: 'UC Berkeley',
                course: 'Computer Engineering',
                skills: 'Java, Spring Boot, MySQL',
                experience: '6 years at Netflix'
            }
        ];
        
        // Set current profile (Dave Richards from Figma design)
        currentProfile = {
            id: 999,
            firstName: 'Dave',
            lastName: 'Richards',
            email: 'dave@mail.com',
            phone: '+91 8332883854',
            role: 'Admin',
            status: 'Active',
            address: '123 Main Street, Mumbai',
            yearOfBirth: '1995',
            gender: 'Male',
            altPhone: '',
            state: 'Maharashtra',
            pincode: '400001',
            country: 'India',
            school: 'Lincoln College',
            course: 'Computer Science Engineering',
            skills: 'JavaScript, React, Node.js, Python, SQL',
            experience: '3 years as Frontend Developer at Tech Corp'
        };
    }
    
    filteredUsers = [...users];
    renderUsers();
    renderProfile();
}

// Render users table
function renderUsers() {
    const tbody = document.getElementById('users-tbody');
    const emptyState = document.getElementById('empty-state');
    const tableContainer = document.getElementById('users-table-container');

    if (filteredUsers.length === 0) {
        tableContainer.style.display = 'none';
        emptyState.style.display = 'block';
        return;
    }

    tableContainer.style.display = 'block';
    emptyState.style.display = 'none';

    tbody.innerHTML = filteredUsers.map(user => {
        const initials = getInitials(user.firstName, user.lastName);
        const avatarColor = getAvatarColor(user.firstName + user.lastName);
        const statusClass = user.status === 'Active' ? 'badge-active' : 'badge-inactive';

        return `
            <tr>
                <td>
                    <div class="user-info">
                        <div class="user-avatar" style="background-color: ${avatarColor}">
                            ${initials}
                        </div>
                        <div class="user-details">
                            <span class="user-name">${user.firstName} ${user.lastName}</span>
                            <span class="user-email">${user.email}</span>
                        </div>
                    </div>
                </td>
                <td>${user.role}</td>
                <td><span class="badge ${statusClass}">${user.status}</span></td>
                <td>${user.phone}</td>
                <td>
                    <div class="action-buttons">
                        <button class="btn btn-secondary btn-icon" onclick="openEditModal(${user.id})" title="Edit">
                            ✏️
                        </button>
                        <button class="btn btn-danger btn-icon" onclick="openDeleteModal(${user.id})" title="Delete">
                            🗑️
                        </button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');
}

// Render profile page
function renderProfile() {
    if (!currentProfile) return;

    document.getElementById('profile-name').textContent = `${currentProfile.firstName} ${currentProfile.lastName}`;
    const emailElement = document.getElementById('profile-email');
    emailElement.childNodes[0].textContent = currentProfile.email + ' ';
    document.getElementById('profile-phone').textContent = currentProfile.phone;
    
    // Basic Info Tab
    document.getElementById('profile-first-name').textContent = currentProfile.firstName;
    document.getElementById('profile-last-name').textContent = currentProfile.lastName;
    document.getElementById('profile-email-detail').textContent = currentProfile.email;
    document.getElementById('profile-yob').textContent = currentProfile.yearOfBirth || '1995';
    document.getElementById('profile-gender').textContent = currentProfile.gender || 'Male';
    document.getElementById('profile-phone-detail').textContent = currentProfile.phone;
    document.getElementById('profile-alt-phone').textContent = currentProfile.altPhone || '-';
    document.getElementById('profile-state').textContent = currentProfile.state || 'Maharashtra';
    document.getElementById('profile-address-detail').textContent = currentProfile.address || '123 Main Street, Mumbai';
    document.getElementById('profile-pincode').textContent = currentProfile.pincode || '400001';
    document.getElementById('profile-country').textContent = currentProfile.country || 'India';
    
    // Education Tab
    document.getElementById('profile-school').textContent = currentProfile.school || 'Lincoln College';
    document.getElementById('profile-course').textContent = currentProfile.course || 'Computer Science Engineering';
    document.getElementById('profile-skills').textContent = currentProfile.skills || 'JavaScript, React, Node.js, Python, SQL';
    
    // Experience Tab
    document.getElementById('profile-experience').textContent = currentProfile.experience || '3 years as Frontend Developer at Tech Corp';
}

// Profile tab switching
function initProfileTabs() {
    const tabs = document.querySelectorAll('.profile-tab');
    const panels = document.querySelectorAll('.tab-panel');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetTab = tab.getAttribute('data-tab');

            // Remove active class from all tabs and panels
            tabs.forEach(t => t.classList.remove('active'));
            panels.forEach(p => {
                p.classList.remove('active');
                p.style.display = 'none';
            });

            // Add active class to clicked tab and corresponding panel
            tab.classList.add('active');
            const targetPanel = document.getElementById(`${targetTab}-tab`);
            targetPanel.style.display = 'block';
            targetPanel.classList.add('active');
        });
    });
}

// Edit basic info modal
function openEditBasicInfo() {
    if (!currentProfile) return;

    const modal = document.getElementById('edit-basic-modal');
    if (!modal) {
        // If modal doesn't exist, use the regular edit modal
        openEditProfileModal();
        return;
    }

    document.getElementById('edit-basic-firstName').value = currentProfile.firstName;
    document.getElementById('edit-basic-lastName').value = currentProfile.lastName;
    document.getElementById('edit-basic-email').value = currentProfile.email;
    document.getElementById('edit-basic-yob').value = currentProfile.yearOfBirth || '';
    document.getElementById('edit-basic-gender').value = currentProfile.gender || '';
    document.getElementById('edit-basic-phone').value = currentProfile.phone;
    document.getElementById('edit-basic-altPhone').value = currentProfile.altPhone || '';
    document.getElementById('edit-basic-address').value = currentProfile.address || '';
    document.getElementById('edit-basic-pincode').value = currentProfile.pincode || '';
    document.getElementById('edit-basic-state').value = currentProfile.state || '';
    document.getElementById('edit-basic-country').value = currentProfile.country || '';

    modal.classList.add('show');
}

function closeEditBasicModal() {
    const modal = document.getElementById('edit-basic-modal');
    if (modal) {
        modal.classList.remove('show');
    }
}

function saveBasicInfo() {
    if (!currentProfile) return;

    currentProfile.firstName = document.getElementById('edit-basic-firstName').value;
    currentProfile.lastName = document.getElementById('edit-basic-lastName').value;
    currentProfile.email = document.getElementById('edit-basic-email').value;
    currentProfile.yearOfBirth = document.getElementById('edit-basic-yob').value;
    currentProfile.gender = document.getElementById('edit-basic-gender').value;
    currentProfile.phone = document.getElementById('edit-basic-phone').value;
    currentProfile.altPhone = document.getElementById('edit-basic-altPhone').value;
    currentProfile.address = document.getElementById('edit-basic-address').value;
    currentProfile.pincode = document.getElementById('edit-basic-pincode').value;
    currentProfile.state = document.getElementById('edit-basic-state').value;
    currentProfile.country = document.getElementById('edit-basic-country').value;

    renderProfile();
    closeEditBasicModal();
}

// Navigation
function navigateTo(page) {
    // Update active link
    document.querySelectorAll('.navbar-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === page) {
            link.classList.add('active');
        }
    });

    // Show selected page
    document.querySelectorAll('.page-view').forEach(view => {
        view.classList.remove('active');
    });
    document.getElementById(`${page}-page`).classList.add('active');
}

// Add event listeners to navigation links
document.querySelectorAll('.navbar-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const page = link.getAttribute('data-page');
        navigateTo(page);
    });
});

// Search functionality
document.getElementById('search-input').addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    
    filteredUsers = users.filter(user => {
        const fullName = `${user.firstName} ${user.lastName}`.toLowerCase();
        const email = user.email.toLowerCase();
        const role = user.role.toLowerCase();
        
        return fullName.includes(searchTerm) || 
               email.includes(searchTerm) || 
               role.includes(searchTerm);
    });
    
    renderUsers();
});

// Add user form submission
document.getElementById('add-user-form').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formMessage = document.getElementById('form-message');
    const newUser = {
        id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        role: document.getElementById('role').value,
        status: document.getElementById('status').value,
        address: document.getElementById('address').value,
        yearOfBirth: '',
        gender: '',
        altPhone: '',
        state: '',
        pincode: '',
        country: '',
        school: '',
        course: '',
        skills: '',
        experience: ''
    };

    // Simulate loading
    formMessage.innerHTML = '<div class="loading"><div class="spinner"></div></div>';
    
    setTimeout(() => {
        users.push(newUser);
        filteredUsers = [...users];
        
        formMessage.innerHTML = `
            <div class="success-message">
                ✓ User added successfully!
            </div>
        `;
        
        document.getElementById('add-user-form').reset();
        
        setTimeout(() => {
            formMessage.innerHTML = '';
            navigateTo('users');
            renderUsers();
        }, 1500);
    }, 800);
});

// Edit user modal
function openEditModal(userId) {
    const user = users.find(u => u.id === userId);
    if (!user) return;

    document.getElementById('edit-user-id').value = user.id;
    document.getElementById('edit-firstName').value = user.firstName;
    document.getElementById('edit-lastName').value = user.lastName;
    document.getElementById('edit-email').value = user.email;
    document.getElementById('edit-phone').value = user.phone;
    document.getElementById('edit-role').value = user.role;
    document.getElementById('edit-status').value = user.status;
    document.getElementById('edit-address').value = user.address;

    document.getElementById('edit-modal').classList.add('show');
}

function closeEditModal() {
    document.getElementById('edit-modal').classList.remove('show');
}

function saveEditUser() {
    const userId = parseInt(document.getElementById('edit-user-id').value);
    const userIndex = users.findIndex(u => u.id === userId);
    
    if (userIndex === -1) return;

    const updatedUser = {
        ...users[userIndex],
        firstName: document.getElementById('edit-firstName').value,
        lastName: document.getElementById('edit-lastName').value,
        email: document.getElementById('edit-email').value,
        phone: document.getElementById('edit-phone').value,
        role: document.getElementById('edit-role').value,
        status: document.getElementById('edit-status').value,
        address: document.getElementById('edit-address').value
    };

    users[userIndex] = updatedUser;
    
    // Update current profile if editing own profile
    if (currentProfile.id === userId) {
        currentProfile = { ...updatedUser };
        renderProfile();
    }

    filteredUsers = [...users];
    renderUsers();
    closeEditModal();
}

// Delete user modal
function openDeleteModal(userId) {
    document.getElementById('delete-user-id').value = userId;
    document.getElementById('delete-modal').classList.add('show');
}

function closeDeleteModal() {
    document.getElementById('delete-modal').classList.remove('show');
}

function confirmDelete() {
    const userId = parseInt(document.getElementById('delete-user-id').value);
    users = users.filter(u => u.id !== userId);
    filteredUsers = [...users];
    renderUsers();
    closeDeleteModal();
}

// Edit profile modal (fallback)
function openEditProfileModal() {
    if (!currentProfile) return;

    document.getElementById('edit-user-id').value = currentProfile.id;
    document.getElementById('edit-firstName').value = currentProfile.firstName;
    document.getElementById('edit-lastName').value = currentProfile.lastName;
    document.getElementById('edit-email').value = currentProfile.email;
    document.getElementById('edit-phone').value = currentProfile.phone;
    document.getElementById('edit-role').value = currentProfile.role;
    document.getElementById('edit-status').value = currentProfile.status;
    document.getElementById('edit-address').value = currentProfile.address;

    document.getElementById('edit-modal').classList.add('show');
}

// Close modals on outside click
window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        e.target.classList.remove('show');
    }
});

// Initialize app on load
window.addEventListener('load', () => {
    initializeApp();
    initProfileTabs();
});

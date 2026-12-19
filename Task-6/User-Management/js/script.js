
// ======================================
// USER MANAGEMENT DASHBOARD
// ======================================

// API Configuration
const API_URL = "https://dummyjson.com/users";
const LIMIT = 10;

// Global Variables
let allUsers = [];
let filteredUsers = [];
let currentPage = 1;

// DOM Elements
const userContainer = document.getElementById("userContainer");
const searchInput = document.getElementById("searchInput");

const genderFilter = document.getElementById("genderFilter");
const ageFilter = document.getElementById("ageFilter");
const departmentFilter = document.getElementById("departmentFilter");
const sortFilter = document.getElementById("sortFilter");

const totalUsers = document.getElementById("totalUsers");
const maleUsers = document.getElementById("maleUsers");
const femaleUsers = document.getElementById("femaleUsers");
const totalDepartments = document.getElementById("totalDepartments");

const departmentStats = document.getElementById("departmentStats");
const resultCount = document.getElementById("resultCount");
const statusMessage = document.getElementById("statusMessage");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pageInfo = document.getElementById("pageInfo");

const refreshBtn = document.getElementById("refreshBtn");

const userModal = document.getElementById("userModal");
const modalBody = document.getElementById("modalBody");
const closeModal = document.getElementById("closeModal");


// ======================================
// 1. FETCH USERS FROM API
// ======================================

async function fetchUsers() {

    try {

        statusMessage.textContent = "Loading users...";

        statusMessage.className = "status-message";

        userContainer.replaceChildren();

        refreshBtn.disabled = true;

        // Fetch the first page to get total users
        let response = await fetch(`${API_URL}?limit=${LIMIT}&skip=0`);

        if (!response.ok) {
            throw new Error("Failed to fetch users from API.");
        }

        let data = await response.json();

        const total = data.total;

        let users = [...data.users];

        // Fetch remaining pages using API pagination
        for (let skip = LIMIT; skip < total; skip += LIMIT) {

            const pageResponse = await fetch(
                `${API_URL}?limit=${LIMIT}&skip=${skip}`
            );

            if (!pageResponse.ok) {
                throw new Error("Unable to fetch remaining users.");
            }

            const pageData = await pageResponse.json();

            users.push(...pageData.users);
        }

        allUsers = users;

        // Update statistics
        updateStatistics();

        // Populate department dropdown
        populateDepartments();

        // Display users
        applyFilters();

    } catch (error) {

        console.error("API Error:", error);

        userContainer.replaceChildren();

        statusMessage.textContent =
            "Unable to load users. Please check your internet connection and try again.";

        statusMessage.className = "status-message error";

        resultCount.textContent = "0 users";

        updatePagination(0);

    } finally {

        refreshBtn.disabled = false;

    }

}


// ======================================
// 2. UPDATE STATISTICS
// ======================================

function updateStatistics() {

    const males = allUsers.filter(
        user => user.gender.toLowerCase() === "male"
    ).length;

    const females = allUsers.filter(
        user => user.gender.toLowerCase() === "female"
    ).length;

    const departments = new Set(
        allUsers.map(user => user.company.department)
    );

    totalUsers.textContent = allUsers.length;

    maleUsers.textContent = males;

    femaleUsers.textContent = females;

    totalDepartments.textContent = departments.size;

    // Department-wise count
    departmentStats.replaceChildren();

    const departmentCounts = {};

    allUsers.forEach(user => {

        const department = user.company.department;

        departmentCounts[department] =
            (departmentCounts[department] || 0) + 1;

    });

    Object.entries(departmentCounts).forEach(
        ([department, count]) => {

            const item = document.createElement("div");

            item.className = "department-item";

            item.textContent = `${department}: ${count}`;

            departmentStats.appendChild(item);

        }
    );

}


// ======================================
// 3. POPULATE DEPARTMENT FILTER
// ======================================

function populateDepartments() {

    const departments = [
        ...new Set(
            allUsers.map(user => user.company.department)
        )
    ].sort();

    departmentFilter.replaceChildren();

    const defaultOption = document.createElement("option");

    defaultOption.value = "all";

    defaultOption.textContent = "All Departments";

    departmentFilter.appendChild(defaultOption);

    departments.forEach(department => {

        const option = document.createElement("option");

        option.value = department;

        option.textContent = department;

        departmentFilter.appendChild(option);

    });

}


// ======================================
// 4. SEARCH, FILTER AND SORT
// ======================================

function applyFilters() {

    const searchValue = searchInput.value.trim().toLowerCase();

    const selectedGender = genderFilter.value;

    const selectedAge = ageFilter.value;

    const selectedDepartment = departmentFilter.value;

    const selectedSort = sortFilter.value;

    // Search and filtering
    filteredUsers = allUsers.filter(user => {

        const firstName = user.firstName.toLowerCase();

        const lastName = user.lastName.toLowerCase();

        const matchesSearch =
            firstName.includes(searchValue) ||
            lastName.includes(searchValue);

        const matchesGender =
            selectedGender === "all" ||
            user.gender.toLowerCase() === selectedGender;

        const matchesAge =
            selectedAge === "all" ||
            (selectedAge === "above" && user.age > 30) ||
            (selectedAge === "below" && user.age < 30);

        const matchesDepartment =
            selectedDepartment === "all" ||
            user.company.department === selectedDepartment;

        return (
            matchesSearch &&
            matchesGender &&
            matchesAge &&
            matchesDepartment
        );

    });

    // Sorting
    switch (selectedSort) {

        case "az":

            filteredUsers.sort((a, b) =>
                a.firstName.localeCompare(b.firstName)
            );

            break;

        case "za":

            filteredUsers.sort((a, b) =>
                b.firstName.localeCompare(a.firstName)
            );

            break;

        case "ageAsc":

            filteredUsers.sort((a, b) => a.age - b.age);

            break;

        case "ageDesc":

            filteredUsers.sort((a, b) => b.age - a.age);

            break;

    }

    // Reset to first page after filtering
    currentPage = 1;

    displayUsers();

}


// ======================================
// 5. DISPLAY USERS DYNAMICALLY
// ======================================

function displayUsers() {

    userContainer.replaceChildren();

    statusMessage.textContent = "";

    const totalPages = Math.ceil(filteredUsers.length / LIMIT);

    const startIndex = (currentPage - 1) * LIMIT;

    const endIndex = startIndex + LIMIT;

    const currentUsers = filteredUsers.slice(
        startIndex,
        endIndex
    );

    resultCount.textContent =
        `${filteredUsers.length} users found`;

    if (filteredUsers.length === 0) {

        statusMessage.textContent = "No users found!";

        updatePagination(0);

        return;

    }

    currentUsers.forEach(user => {

        const card = document.createElement("div");

        card.className = "user-card";

        // Profile Image
        const image = document.createElement("img");

        image.src = user.image;

        image.alt = `${user.firstName} ${user.lastName}`;

        image.loading = "lazy";

        image.onerror = () => {
            image.style.display = "none";
        };

        // User Name
        const name = document.createElement("h3");

        name.textContent =
            `${user.firstName} ${user.lastName}`;

        // User ID
        const id = document.createElement("p");

        id.className = "user-id";

        id.textContent = `User ID: ${user.id}`;

        // Gender Badge
        const gender = document.createElement("span");

        gender.className = "gender-badge";

        gender.textContent = user.gender;

        // Information Container
        const info = document.createElement("div");

        info.className = "user-info";

        const address = [
            user.address.address,
            user.address.city,
            user.address.state
        ].filter(Boolean).join(", ");

        const details = [
            ["Age", user.age],
            ["Email", user.email],
            ["Phone", user.phone],
            ["Address", address],
            ["Company", user.company.name]
        ];

        details.forEach(([label, value]) => {

            const line = document.createElement("p");

            const strong = document.createElement("strong");

            strong.textContent = `${label}: `;

            line.appendChild(strong);

            line.appendChild(
                document.createTextNode(value || "N/A")
            );

            info.appendChild(line);

        });

        // View Details Button
        const button = document.createElement("button");

        button.className = "details-btn";

        button.textContent = "View Details";

        button.addEventListener("click", () => {

            showUserDetails(user);

        });

        // Append elements to card
        card.appendChild(image);

        card.appendChild(name);

        card.appendChild(id);

        card.appendChild(gender);

        card.appendChild(info);

        card.appendChild(button);

        // Append card to main container
        userContainer.appendChild(card);

    });

    updatePagination(totalPages);

}


// ======================================
// 6. PAGINATION
// ======================================

function updatePagination(totalPages) {

    pageInfo.textContent =
        `Page ${totalPages === 0 ? 0 : currentPage} of ${totalPages}`;

    prevBtn.disabled = currentPage <= 1;

    nextBtn.disabled =
        totalPages === 0 || currentPage >= totalPages;

}


// Previous Button
prevBtn.addEventListener("click", () => {

    if (currentPage > 1) {

        currentPage--;

        displayUsers();

        window.scrollTo({
            top: document.getElementById("users").offsetTop,
            behavior: "smooth"
        });

    }

});


// Next Button
nextBtn.addEventListener("click", () => {

    const totalPages = Math.ceil(
        filteredUsers.length / LIMIT
    );

    if (currentPage < totalPages) {

        currentPage++;

        displayUsers();

        window.scrollTo({
            top: document.getElementById("users").offsetTop,
            behavior: "smooth"
        });

    }

});


// ======================================
// 7. VIEW USER DETAILS MODAL
// ======================================

function showUserDetails(user) {

    modalBody.replaceChildren();

    const profile = document.createElement("div");

    profile.className = "modal-profile";

    const image = document.createElement("img");

    image.src = user.image;

    image.alt = `${user.firstName} ${user.lastName}`;

    const name = document.createElement("h2");

    name.textContent =
        `${user.firstName} ${user.lastName}`;

    const subtitle = document.createElement("p");

    subtitle.textContent = `User ID: ${user.id}`;

    profile.appendChild(image);

    profile.appendChild(name);

    profile.appendChild(subtitle);

    const details = document.createElement("div");

    details.className = "modal-details";

    const address = [
        user.address.address,
        user.address.city,
        user.address.state,
        user.address.postalCode,
        user.address.country
    ].filter(Boolean).join(", ");

    const fields = [
        ["First Name", user.firstName],
        ["Last Name", user.lastName],
        ["Age", user.age],
        ["Gender", user.gender],
        ["Email", user.email],
        ["Phone", user.phone],
        ["Address", address],
        ["Company", user.company.name],
        ["Department", user.company.department],
        ["Job Title", user.company.title],
        ["University", user.university],
        ["Birth Date", user.birthDate],
        ["Blood Group", user.bloodGroup]
    ];

    fields.forEach(([label, value]) => {

        const item = document.createElement("div");

        const heading = document.createElement("p");

        heading.textContent = label;

        const content = document.createElement("strong");

        content.textContent = value || "N/A";

        item.appendChild(heading);

        item.appendChild(content);

        details.appendChild(item);

    });

    modalBody.appendChild(profile);

    modalBody.appendChild(details);

    userModal.classList.add("show");

}


// Close Modal
closeModal.addEventListener("click", () => {

    userModal.classList.remove("show");

});


// Close when clicking outside modal
userModal.addEventListener("click", (event) => {

    if (event.target === userModal) {

        userModal.classList.remove("show");

    }

});


// Close modal using Escape key
document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        userModal.classList.remove("show");

    }

});


// ======================================
// 8. EVENT LISTENERS
// ======================================

// Search
searchInput.addEventListener("input", applyFilters);

// Gender Filter
genderFilter.addEventListener("change", applyFilters);

// Age Filter
ageFilter.addEventListener("change", applyFilters);

// Department Filter
departmentFilter.addEventListener("change", applyFilters);

// Sorting
sortFilter.addEventListener("change", applyFilters);

// Refresh
refreshBtn.addEventListener("click", fetchUsers);


// ======================================
// 9. INITIALIZE DASHBOARD
// ======================================

fetchUsers();

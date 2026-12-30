const studentForm = document.getElementById("js-form");
const studentList = document.getElementById("student-list");

const studentName = document.getElementById("student-name");
const studentId = document.getElementById("student-id");
const studentAge = document.getElementById("student-age");
const studentClass = document.getElementById("student-class");
const parentName = document.getElementById("parent-name");
const contactNumber = document.getElementById("contact-number");

const submitBtn = document.getElementById("submit-btn");
const cancelBtn = document.getElementById("cancel-btn");

const searchInput = document.getElementById("search-input");
const classFilter = document.getElementById("class-filter");
const ageHint = document.getElementById("age-hint");

// Load existing records
let students = JSON.parse(localStorage.getItem("students")) || [];

let editingStudentId = null;

// Age limits for each class
const ageLimits = {
    "9th": { min: 13, max: 18 },
    "10th": { min: 14, max: 19 },
    "11th": { min: 15, max: 21 },
    "12th": { min: 16, max: 22 }
};


// Save students
function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}


// Full name validation
function isFullName(name) {
    const namePattern =
        /^[\p{L}][\p{L}'’-]*(?:\s+[\p{L}][\p{L}'’-]*)+$/u;

    return namePattern.test(name.trim());
}


// Contact number: digits only, maximum 11
contactNumber.addEventListener("input", () => {
    contactNumber.value = contactNumber.value
        .replace(/\D/g, "")
        .slice(0, 11);
});


// Student ID: SB- followed by 4 digits
studentId.addEventListener("input", () => {
    const digits = studentId.value
        .replace(/\D/g, "")
        .slice(0, 4);

    studentId.value = digits ? `SB-${digits}` : "";
});


// Automatically update age limits when class changes
function updateAgeLimits() {
    const selectedClass = studentClass.value;
    const limits = ageLimits[selectedClass];

    if (!limits) {
        studentAge.removeAttribute("min");
        studentAge.removeAttribute("max");

        ageHint.textContent =
            "Select a class to see its permitted age range.";

        return;
    }

    studentAge.min = limits.min;
    studentAge.max = limits.max;

    ageHint.textContent =
        `Permitted age for ${selectedClass}: ${limits.min}–${limits.max} years.`;
}

studentClass.addEventListener("change", updateAgeLimits);


// Validate form
function validateForm() {
    const name = studentName.value.trim();
    const id = studentId.value.trim();
    const age = Number(studentAge.value);
    const selectedClass = studentClass.value;
    const parent = parentName.value.trim();
    const contact = contactNumber.value.trim();

    if (!isFullName(name)) {
        alert("Enter the student's first and last name.");
        studentName.focus();
        return false;
    }

    if (!/^SB-\d{4}$/.test(id)) {
        alert("Student ID must follow SB-XXXX format.");
        studentId.focus();
        return false;
    }

    if (!selectedClass || !ageLimits[selectedClass]) {
        alert("Please select a valid class.");
        studentClass.focus();
        return false;
    }

    const limits = ageLimits[selectedClass];

    if (
        studentAge.value === "" ||
        !Number.isInteger(age) ||
        age < limits.min ||
        age > limits.max
    ) {
        alert(
            `Age for ${selectedClass} must be between ${limits.min} and ${limits.max}.`
        );

        studentAge.focus();
        return false;
    }

    if (!isFullName(parent)) {
        alert("Enter the parent's first and last name.");
        parentName.focus();
        return false;
    }

    if (!/^\d{11}$/.test(contact)) {
        alert("Contact number must contain exactly 11 digits.");
        contactNumber.focus();
        return false;
    }

    return true;
}


// Search and class filtering
function getFilteredStudents() {
    const searchTerm = searchInput.value.trim().toLowerCase();
    const selectedFilter = classFilter.value;

    return students.filter((student) => {
        const matchesSearch =
            student.name.toLowerCase().includes(searchTerm) ||
            student.id.toLowerCase().includes(searchTerm) ||
            student.parentName.toLowerCase().includes(searchTerm) ||
            student.contact.toLowerCase().includes(searchTerm);

        const matchesClass =
            selectedFilter === "all" ||
            student.studentClass === selectedFilter;

        return matchesSearch && matchesClass;
    });
}


// Render student records
function renderStudents() {
    studentList.innerHTML = "";

    const filteredStudents = getFilteredStudents();

    if (filteredStudents.length === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");

        if (students.length === 0) {
            cell.textContent = "No student records found.";
        } else {
            cell.textContent = "No students match your search or filter.";
        }

        cell.colSpan = 7;
        cell.className = "empty-message";

        row.appendChild(cell);
        studentList.appendChild(row);

        return;
    }

    filteredStudents.forEach((student) => {
        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        const idCell = document.createElement("td");
        const ageCell = document.createElement("td");
        const classCell = document.createElement("td");
        const parentCell = document.createElement("td");
        const contactCell = document.createElement("td");
        const actionCell = document.createElement("td");

        nameCell.textContent = student.name;
        idCell.textContent = student.id;
        ageCell.textContent = student.age;
        classCell.textContent = student.studentClass;
        parentCell.textContent = student.parentName;
        contactCell.textContent = student.contact;

        // Edit button
        const editBtn = document.createElement("button");

        editBtn.textContent = "Edit";
        editBtn.className = "edit-btn";
        editBtn.type = "button";

        editBtn.addEventListener("click", () => {
            editStudent(student.id);
        });

        // Delete button
        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";
        deleteBtn.type = "button";

        deleteBtn.addEventListener("click", () => {
            deleteStudent(student.id);
        });

        actionCell.append(editBtn, deleteBtn);

        row.append(
            nameCell,
            idCell,
            ageCell,
            classCell,
            parentCell,
            contactCell,
            actionCell
        );

        studentList.appendChild(row);
    });
}


// Update table whenever search or filter changes
searchInput.addEventListener("input", renderStudents);
classFilter.addEventListener("change", renderStudents);


// Add or update student
studentForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!validateForm()) {
        return;
    }

    const student = {
        name: studentName.value.trim(),
        id: studentId.value.trim(),
        age: Number(studentAge.value),
        studentClass: studentClass.value,
        parentName: parentName.value.trim(),
        contact: contactNumber.value.trim()
    };

    // Check duplicate IDs
    const duplicateId = students.some((existingStudent) => {
        return (
            existingStudent.id === student.id &&
            existingStudent.id !== editingStudentId
        );
    });

    if (duplicateId) {
        alert("This Student ID already exists!");
        studentId.focus();
        return;
    }

    // Update existing student
    if (editingStudentId !== null) {
        const studentIndex = students.findIndex((existingStudent) => {
            return existingStudent.id === editingStudentId;
        });

        if (studentIndex === -1) {
            alert("Student record not found.");
            resetForm();
            return;
        }

        students[studentIndex] = student;
    }

    // Add new student
    else {
        students.push(student);
    }

    saveStudents();

    renderStudents();

    resetForm();
});


// Edit student
function editStudent(id) {
    const student = students.find((student) => {
        return student.id === id;
    });

    if (!student) return;

    studentName.value = student.name;
    studentId.value = student.id;
    studentAge.value = student.age;
    studentClass.value = student.studentClass;
    parentName.value = student.parentName;
    contactNumber.value = student.contact;

    editingStudentId = student.id;

    updateAgeLimits();

    submitBtn.textContent = "Update Student";
    cancelBtn.hidden = false;

    studentForm.scrollIntoView({
        behavior: "smooth"
    });
}


// Delete student
function deleteStudent(id) {
    const confirmation = confirm(
        "Are you sure you want to delete this student?"
    );

    if (!confirmation) return;

    students = students.filter((student) => {
        return student.id !== id;
    });

    if (editingStudentId === id) {
        resetForm();
    }

    saveStudents();

    renderStudents();
}


// Reset form
function resetForm() {
    studentForm.reset();

    editingStudentId = null;

    submitBtn.textContent = "Add Student";

    cancelBtn.hidden = true;

    updateAgeLimits();
}


// Cancel editing
cancelBtn.addEventListener("click", () => {
    resetForm();
});


// Initial setup
cancelBtn.hidden = true;

updateAgeLimits();

renderStudents();
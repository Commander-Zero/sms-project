const studentForm = document.getElementById("js-form");
const studentList = document.getElementById("student-list");

// Select all input elements
const studentName = document.getElementById("student-name");
const studentId = document.getElementById("student-id");
const studentAge = document.getElementById("student-age");
const studentClass = document.getElementById("student-class");
const parentName = document.getElementById("parent-name");
const contactNumber = document.getElementById("contact-number");

function submitListener() {
    studentForm.addEventListener("submit", (event) => {
        event.preventDefault();

        // Create student object
        const student = {
            name: studentName.value.trim(),
            id: studentId.value.trim(),
            age: Number(studentAge.value),
            studentClass: studentClass.value,
            parentName: parentName.value.trim(),
            contact: contactNumber.value.trim()
        };

        console.log(student);
    });
}

submitListener();
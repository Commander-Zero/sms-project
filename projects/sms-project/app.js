
const studentForm = document.getElementById("js-form");
const studentList = document.getElementById("student-list");

const studentName = document.getElementById("student-name");
const studentId = document.getElementById("student-id");
const studentAge = document.getElementById("student-age");
const studentClass = document.getElementById("student-class");
const parentName = document.getElementById("parent-name");
const contactNumber = document.getElementById("contact-number");

function submitListener() {
    studentForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const student = {
            name: studentName.value.trim(),
            id: studentId.value.trim(),
            age: Number(studentAge.value),
            studentClass: studentClass.value,
            parentName: parentName.value.trim(),
            contact: contactNumber.value.trim()
        };

        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        const idCell = document.createElement("td");
        const ageCell = document.createElement("td");
        const classCell = document.createElement("td");
        const parentCell = document.createElement("td");
        const contactCell = document.createElement("td");

        nameCell.textContent = student.name;
        idCell.textContent = student.id;
        ageCell.textContent = student.age;
        classCell.textContent = student.studentClass;
        parentCell.textContent = student.parentName;
        contactCell.textContent = student.contact;

        row.append(
            nameCell,
            idCell,
            ageCell,
            classCell,
            parentCell,
            contactCell
        );

        studentList.appendChild(row);

        studentForm.reset();
    });
}

submitListener();

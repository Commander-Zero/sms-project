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



let students = JSON.parse(localStorage.getItem("students")) || [];

let editingStudentId = null;



function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}



function renderStudents() {

    studentList.innerHTML = "";

    if (students.length === 0) {

        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.textContent = "No student records found.";
        cell.colSpan = 7;
        cell.className = "empty-message";

        row.appendChild(cell);
        studentList.appendChild(row);

        return;
    }

    students.forEach((student) => {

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


        const editBtn = document.createElement("button");

        editBtn.textContent = "Edit";
        editBtn.className = "edit-btn";

        editBtn.addEventListener("click", () => {
            editStudent(student.id);
        });



        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";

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



    const duplicateId = students.some((existingStudent) => {

        return existingStudent.id === student.id &&
            existingStudent.id !== editingStudentId;

    });

    if (duplicateId) {
        alert("This Student ID already exists!");
        return;
    }



    if (editingStudentId !== null) {

        const studentIndex = students.findIndex((existingStudent) => {

            return existingStudent.id === editingStudentId;

        });

        students[studentIndex] = student;

        editingStudentId = null;

        submitBtn.textContent = "Add Student";
        cancelBtn.hidden = true;

    }


    else {

        students.push(student);

    }


    saveStudents();

    renderStudents();

    studentForm.reset();

});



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

    submitBtn.textContent = "Update Student";
    cancelBtn.hidden = false;

    studentForm.scrollIntoView({
        behavior: "smooth"
    });

}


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



function resetForm() {

    studentForm.reset();

    editingStudentId = null;

    submitBtn.textContent = "Add Student";

    cancelBtn.hidden = true;

}



cancelBtn.addEventListener("click", () => {

    resetForm();

});



renderStudents();
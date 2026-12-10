const studentForm = document.getElementById("js-form");
const studentList = document.getElementById("student-list");

function submitListener() {
    studentForm.addEventListener("submit", (event) => {
        event.preventDefault();

        console.log("Form submitted!");
    });
}

submitListener();

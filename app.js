let stuInfo = {
  name: "Ali",
  id: "st001",
  age: "16",
  studentClass: "10th",
  parent: "ahmed",
  contact: "12345678909"
}

const studentForm = document.getElementById("js-form");
const studentList = document.getElementById("student-list");

function  submitListener(studentForm, studentList) {
  studentForm.addEventListener("submit", (event, studentList) => {
    event.preventDefault();
  });
}


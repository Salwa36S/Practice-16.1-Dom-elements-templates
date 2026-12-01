// Task 2: renderNames (Easy)
// Show every name from the array in the list.
//
// - Use forEach.
// - Create one li for each name.
//
// Expected result:
// The list shows the four names.

const students = ["Aisha", "Omar", "Sara", "Ali"];
const studentList = document.querySelector('#list')
students.forEach((student) =>{
    const stud =  document.createElement('li')
    stud.textContent =student
    studentList.append(stud)
})
// your code

// Get the form and the student list
const form = document.getElementById("registrationForm");
const studentList = document.getElementById("studentList");

// Listen for form submission
form.addEventListener("submit", function(e) {
    e.preventDefault(); // Prevent page reload

    // Get input values
    const name = document.getElementById("name").value;
    const matric = document.getElementById("matric").value;
    const department = document.getElementById("department").value;

    // Get selected courses
    const courses = [];
    document.querySelectorAll('input[type="checkbox"]:checked')
        .forEach(course => courses.push(course.value));

    // Create a student object
    const student = { name, matric, department, courses };

    // Get existing students from localStorage or start empty
    let students = JSON.parse(localStorage.getItem("students")) || [];

    // Add new student
    students.push(student);

    // Save back to localStorage
    localStorage.setItem("students", JSON.stringify(students));

    // Update the displayed list
    displayStudents(students);

    // Clear the form
    form.reset();
});

// Function to display students
function displayStudents(students) {
    studentList.innerHTML = ""; // Clear existing list
    students.forEach(s => {
        const li = document.createElement("li");
        li.textContent = `${s.name} (${s.matric}) - ${s.courses.join(", ")}`;
        studentList.appendChild(li);
    });
}

// Display students on page load
displayStudents(JSON.parse(localStorage.getItem("students")) || []);

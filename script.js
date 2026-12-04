
// (a) Array of Objects Creation

const enrollments = [
    {
        studentName: "Arun",
        rollNumber: "101",
        courseName: "JavaScript",
        department: "CSE",
        status: "Enrolled"
    },
    {
        studentName: "Priya",
        rollNumber: "102",
        courseName: "React JS",
        department: "CSE",
        status: "Enrolled"
    },
    {
        studentName: "Kumar",
        rollNumber: "103",
        courseName: "JavaScript",
        department: "CSE",
        status: "Pending"
    },
    {
        studentName: "Divya",
        rollNumber: "104",
        courseName: "Python",
        department: "IT",
        status: "Enrolled"
    },
    {
        studentName: "Ravi",
        rollNumber: "105",
        courseName: "Python",
        department: "IT",
        status: "Enrolled"
    }
];

// Function to dynamically display records

function displayRecords() {

    const department = document.getElementById("department").value;
    const course = document.getElementById("course").value;

    // (b) Using filter() to select department students

    const filteredStudents = enrollments.filter(
        student => student.department === department
    );

    // Using map() to retrieve student names

    const studentNames = filteredStudents.map(
        student => student.studentName
    );

    // Filter students belonging to selected course

    const courseRecords = filteredStudents.filter(
        student => student.courseName === course
    );

    // Using map() to retrieve course student names

    const courseStudents = courseRecords.map(
        student => student.studentName
    );

    // Using reduce() to count enrolled students

    const totalEnrolled = courseRecords.reduce(
        (count, student) => {
            if (student.status === "Enrolled") {
                return count + 1;
            }
            return count;
        }, 0
    );

    // (c) Dynamic Output Display

    document.getElementById("studentRecords").innerHTML =
        filteredStudents.map(student => `
            <tr>
                <td>${student.studentName}</td>
                <td>${student.rollNumber}</td>
                <td>${student.courseName}</td>
                <td>${student.department}</td>
                <td>${student.status}</td>
            </tr>
        `).join("");

    document.getElementById("selectedDepartment").textContent =
        "Selected Department: " + department;

    document.getElementById("studentNames").textContent =
        "Students: " + (studentNames.join(", ") || "None");

    document.getElementById("courseStudents").textContent =
        course + " Students: " + (courseStudents.join(", ") || "None");

    document.getElementById("totalEnrolled").textContent =
        "Total Enrolled in " + course + ": " + totalEnrolled;
}

// Display records when the webpage loads

displayRecords();

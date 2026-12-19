// Get student information
let fullName = prompt("Enter your full name:");
let numberOfCourses = Number(prompt("How many courses do you take?"));

let totalGrade = 0;
let courseDetails = "";

// Get course names and grades
for (let i = 1; i <= numberOfCourses; i++) {
    let courseName = prompt("Enter course " + i + " name:");
    let grade = Number(prompt("Enter your grade for " + courseName + " (0-100):"));

    totalGrade = totalGrade + grade;

    courseDetails += courseName + ": " + grade + "\n";
}

// Calculate average
let average = totalGrade / numberOfCourses;

// Determine performance
let result;

if (average >= 90) {
    result = "Excellent";
} else if (average >= 80) {
    result = "Very Good";
} else if (average >= 70) {
    result = "Good";
} else if (average >= 50) {
    result = "Pass";
} else {
    result = "Fail";
}

// Display results
alert(
    "STUDENT REPORT\n\n" +
    "Student Name: " + fullName + "\n\n" +
    "COURSE RESULTS:\n" +
    courseDetails + "\n" +
    "Total Grade: " + totalGrade + "\n" +
    "Average: " + average.toFixed(2) + "%\n" +
    "Overall Performance: " + result
);
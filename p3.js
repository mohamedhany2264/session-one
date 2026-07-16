let studentName = prompt("Enter Student Name:");
let attendance = Number(prompt("Attendance Percentage:"));
let midterm = Number(prompt("Midterm Score:"));
let finalExam = Number(prompt("Final Exam Score:"));
let assignment = Number(prompt("Assignment Score:"));
let tuition = prompt("Tuition Paid? (Yes/No)");

if (tuition !== "Yes") {

    alert("You Cannot View Your Result");

}
else if (attendance < 75) {

    alert("Failed because of Attendance");

}
else {

    let total = midterm + finalExam + assignment;

    let grade = "";

    if (total >= 90) {
        grade = "A";
    }
    else if (total >= 80) {
        grade = "B";
    }
    else if (total >= 70) {
        grade = "C";
    }
    else if (total >= 60) {
        grade = "D";
    }
    else {
        grade = "F";
    }

    let status;

    if (grade === "F") {
        status = "Failed";
    } else {
        status = "Passed";
    }

    alert(
        "Student: " + studentName +
        "\nTotal: " + total +
        "\nGrade: " + grade +
        "\nStatus: " + status
    );

    if (grade === "A") {
        alert("Congratulations! You are eligible for a Scholarship.");
    }

}
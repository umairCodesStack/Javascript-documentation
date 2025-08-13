//Section 01 
        let Name= "John Doe";
        console.log(  Name , typeof Name);
        let rollNumber = 42;
        console.log(rollNumber , typeof rollNumber);
        let isStudent = true;
        console.log(isStudent ,typeof isStudent);
        
//Section 02
 
    let num1=15.5;
    let num2=10.5;
    console.log("Sum is" , num1 + num2);
    console.log("Subtraction is" , num1 - num2);
    console.log(num1 * num2);
    console.log(num1 / num2);
    console.log(num1 % num2);
    let num3 = 5;
    let num4 = 2;``
    console.log(num3 ** num4);
    console.log(num3++ + num4);

//Section 03
function greetUser(name) {
    console.log("Hello, " + name + "!");
}

greetUser("Alice");

function calculateArea(length, width) {
    return length * width;
}

console.log("Area is: " + calculateArea(5, 10));

function isAdult(age) {
    return age >= 18 ? "Adult" : "Not an adult";
}
console.log(isAdult(20));

//Section 04
let student={name:"John", rollNumber:42, marks:100, isPassed:true};
student.grade="A";
delete student.isPassed;
student.marks=90;
console.log(student);

//Section 05
function getStudentReport(student) {
    if (student.marks >= 85) {
        student.grade = "A";
    } else if (student.marks >= 70) {
        student.grade = "B";
    } else if (student.marks >= 50) {
        student.grade = "C";
    } else {
        student.grade = "F";
    }

    return `Name: ${student.name}, Roll Number: ${student.rollNumber}, Marks: ${student.marks}, Grade: ${student.grade}`;
}

let student1 = { name: "Alice", rollNumber: 1, marks: 90 };
console.log(getStudentReport(student1));



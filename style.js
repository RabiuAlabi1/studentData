let students = [
    {name: "Rabiu", age: 20, course: "JavaScript", score: 85},
    {name: "Musa", age: 40, course: "Java", score: 72},
    {name: "Sarah", age: 29, course: "Script", score: 65},
    {name: "Raul", age: 24, course: "CSS", score: 48},
    {name: "Joy", age: 30, course: "Python", score: 90},
];
let passed = 0;
let failed = 0;

for(let i = 0; i < students.length; i++){
    let student = students[i];
    console.log("Name: " + student.name);
    console.log("Age: " + student.age);
    console.log("Course: " + student.course);
    console.log("Score: " + student.score);

    if(student.score >= 50){
        console.log("Status: Passed")
        passed++;
    } else{
        console.log("Status: Failed")
        failed++;
    }

let grade;
if(student.score >= 80){
    grade = "A";
}else if(student.score >= 70){
    grade = "B"
}else if(student.score >= 60){
    grade = "C"
}else if(student.score >= 50){
    grade = "D"
}else{
    grade = "F"
}

switch(grade){
    case "A":
        console.log("Remark: Excellent");
        break;
    case "B":
        console.log("Remark: Good Very");
        break;
    case "C":
        console.log("Remark: Good");
        break;
    case "D":
        console.log("Remark: Pass");
        break;
    case "F":
        console.log("Remark: Fail");
        break;
}
console.log("------------------------------------------------------")
}
console.log("Total Passed: " + passed)
console.log("Total Passed: " + failed)
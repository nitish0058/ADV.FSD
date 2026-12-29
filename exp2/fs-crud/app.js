
const fs = require('fs');


if (!fs.existsSync('MyFolder')) {
    fs.mkdirSync('MyFolder');
    console.log("Directory created successfully");
}


fs.writeFileSync('MyFolder/student.txt',
    'Name: Nitish\nCourse: BTech ECE');

console.log("File created successfully");


const data = fs.readFileSync('MyFolder/student.txt', 'utf8');
console.log("\nFile Content:\n" + data);


fs.appendFileSync('MyFolder/student.txt',
    '\nSemester: 3');

console.log("\nFile updated successfully");

console.log(fs.readFileSync('MyFolder/student.txt', 'utf8'));

fs.renameSync('MyFolder/student.txt',
    'MyFolder/details.txt');

console.log("\nFile renamed successfully");


fs.unlinkSync('MyFolder/details.txt');

console.log("File deleted successfully");


fs.rmdirSync('MyFolder');

console.log("Directory deleted successfully");

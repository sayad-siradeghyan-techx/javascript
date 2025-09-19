// Variable Declaration & Logging

const firstName = 'Sayad';
const lastName = 'Siradeghyan';
const birthYear = 1998;
const currentYear = 2025;
const isStudent = false;
const hobbies = ['football', 'music', 'learning', 'walking'];
const contact = {
    email: 'sayad@gmail.com',
    phone: '1818-286-2759',
    city: 'Yerevan',
}

console.log(`Hi, my name is ${firstName} ${lastName}. I live in ${contact.city}.`);
console.log(`I am ${currentYear - birthYear} years old and currently ${isStudent ? "a student" : "not a student"}.`);

// Type Coercion & Comparison

const ageString = '25';
const ageNumber = 25;
console.log(`ageString + ageNumber = ${ageString + ageNumber}`);
console.log(`ageString == ageNumber: ${ageString == ageNumber}\nageString === ageNumber: ${ageString === ageNumber}`);

// if Statement

const max = 100;
const min = 0;
const grade = Math.floor(Math.random() * (max - min + 1) + min);
let score = null;

if (grade >= 90 && grade <= 100) {
    score = 'A';
    console.log(`${score}: 90-100`);
} else if (grade >= 80 && grade <= 89) {
    score = 'B';
    console.log(`${score}: 80-89`);
} else if (grade >= 70 && grade <= 79) {
    score = 'C';
    console.log(`${score}: 70-79`);
} else if (grade >= 60 && grade <= 69) {
    score = 'D';
    console.log(`${score}: 60-69`);
} else {
    score = 'F';
    console.log(`${score}: below 60`);
}

// switch Statement

switch(score) {
    case 'A':
        console.log('Excellent work!');
        break;
    case 'B': 
        console.log('Good job!');
        break;
    case 'C':
        console.log('Keep improving.');
        break;
    case 'D':
        console.log('Try harder.');
        break;
    default: 
        console.log('Needs serious effort.');
        break;
}

// ternary Operator

console.log(score <= 'C' ? 'You passed' : 'You failed');
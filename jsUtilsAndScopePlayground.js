// Part A: JavaScript Utilities Library (Functions)

let nums = [-8, 0, 9, 15, 27, 102]

// binary search - finds and returns the index of the target value (-1 otherwise) in a sorted array in log n, 
function binarySearch(arr, target) {
    let start = 0;
    let end = arr.length - 1;
    while(start <= end) {
        let mid = Math.floor((start + end) / 2);
        if (arr[mid] === target) {
            return mid;
        }
        if (arr[mid] < target) {
            start = mid + 1;
        } else {
            end = mid - 1;
        }
    }

    return -1;
}

// console.log(binarySearch(nums, 27));

// calculates the factorial of a number
function factorial(num) {
    if (num <= 1) {
        return 1;
    }
    return num * factorial(num - 1);
}

// console.log(factorial(5));

// returns the number of the corresponding index in Fibonacci sequence 
const fibonacci = function(index) {
    if (index < 0) {
        return 0;
    }
    let arr = [0,1];
    for (let i = 2; i <= index; ++i) {
        arr[i] = arr[i - 1] + arr[i - 2];
    }
    
    return arr[index];
}

// console.log(fibonacci(10));

// generates a random integer from the specified range, both sides including
function generateRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min);
}    

// console.log(generateRandomNumber(0,10));

// decrements the provided number
const decrementNumber = (num) => --num;

// console.log(decrementNumber(100));


// checks if a number is even or odd
const oddOrEven = function(num) {
    if (num % 2 === 0) {
        return "even";
    }    

    return "odd";
}    

// console.log(oddOrEven(0));


//  Part B: Scope Simulation & Analysis

let globalVariable = "I'm global variable";

function test() {
    var funcLvl = 'outdated';
    if (globalVariable) {
        let found = true;
        globalVariable+= "!!"
    } else {
        const notFound = true;
    }

    (function nested() {
        let allVariables = [];             
        allVariables.push(globalVariable); // can be accessed from anywhere in the file
        allVariables.push(funcLvl);        // outer scope function variable var, which can be accessed from anywhere in the function
        // allVariables.push(found);       /* cannot be accessed outside of the block, as they are block scope variables 
        // allVariables.push(notFound);     and their visibility is limited to the scope they are declared */
    })();
    
    // console.log(allVariables);          // will fail because it's a function scope variable, it's visibility is the function scope in which it was declared
}


test();

// console.log(globalVariable = globalVariable.toUpperCase());

// // Part C: Hoisting & TDZ Debugger

// console.log(hoist1); // because of hoisting, it's value is undefined here and we won't get an error accessing it's value
// console.log(tdz1);   /* ReferenceError: Cannot access 'tdz1' before initialization -> 
//                         it's in a TDZ and we can't get an access until it is out of the it (means it's initialization) */
// console.log(tdz3);   // same for const 
// console.log(notDefined);  /* some may say let/const do not hoist but we can clearly see the difference 
//                              when trying to log a not defined variable.  ReferenceError: notDefined is not defined */

// greeting();               // function definitions do hoist too, like var
// adder(1,2);               // ReferenceError: Cannot access 'adder' before initialization, same as let/const logic described above

var hoist1 = "I'm var";
let tdz1 = "I'm let";
const tdz2 = "I'm const";

function greeting() {
    console.log("Hello!");
}

const adder = (num1, num2) => num1 + num2;

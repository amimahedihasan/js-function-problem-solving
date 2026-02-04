
// ### Task-4  
// Write a function called count_zero() which will take a binary string (Binary string is a string which is consist of only 0 and 1) as parameter and count how many 0’s are there in that string.

// ---

// Task-4
function count_zero (string , numbersIsFound){
    // console.log(string)
    let count = 0;
    for (let i = 0 ; i<string.length ; i++){
        if (string[i] === numbersIsFound){
            count ++;
        }
    }
    return count;
}
let thisStrings = '0011010101';
console.log(count_zero(thisStrings, '0'));

// Another Way
function count_zero(string , target){
    let segments = string.split(target)
    let count = segments.length - 1;
    return count;
}
let binaryCount = '01010001001100';
console.log(count_zero(binaryCount, '0'));

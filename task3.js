
// ### Task-3
// Write a function called make_avg() which will take an array of integers and the size of that array and return the average of those values.

// ---

// Task-3
function make_avg(array){
    let intArray = []
    let sum = 0;
    for(const arrayElement of array){
        // console.log(arrayElement)
        intArray.push(arrayElement)
        sum = sum + arrayElement
        let average = sum / intArray.length
    }
    return average
}
const thisArray = [21, 6, 2, 9, 5, 5]
const result =  make_avg(thisArray)
console.log('The average is' , result)
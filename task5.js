// ### Task-5 
// Write a function called odd_even() which takes an integer value and tells whether this value is even or odd. If even return `Even`. If odd return `Odd`


// Task 5
function odd_even (intNumbers){
    if (intNumbers %2 === 0){
       return('Even');
    }
    else{
         return('Odd');

    }
}

const result = odd_even(25);
console.log(result);
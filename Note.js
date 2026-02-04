/**
 * জাভাস্ক্রিপ্ট ফাংশন লার্নিং নোটস
 * বিষয়: ফাংশন সিনট্যাক্স, প্যারামিটার, রিটার্ন এবং অ্যারে অপারেশন
 */

// ১. ফাংশন সিনট্যাক্স (Function Syntax)
// -------------------------------------------------------
// function functionName(parameter) {
//     // ফাংশন বডি (এখানে কাজ লেখা হয়)
//     return result; 
// }
// functionName(argument); // ফাংশন কল করার নিয়ম


// ভিডিও ১ ও ২: বেসিক ফাংশন ডিক্লেয়ারেশন
// -------------------------------------------------------

function fanOffkor() { 
    // নোট: এটি একটি সাধারণ ফাংশন যা ফ্যান বন্ধ করার ধাপগুলো কনসোলে দেখাবে।
    console.log('bosa theke uthe dara');
    console.log('walk towards the switch');
    console.log('Click the switch to off of the fan');
}
fanOffkor(); // ফাংশন কল করা হলো


function brushTeeth() { 
    // নোট: প্রতিদিনের ব্রাশ করার কাজটিকে একটি ফাংশনের ভেতর রাখা হয়েছে।
    console.log('pic pu the brush');
    console.log('add paste');
    console.log('2 min goso and fena felo');
}
brushTeeth(); 


// ভিডিও ৩ ও ৪: প্যারামিটার এবং আর্গুমেন্ট (Parameters & Arguments)
// -------------------------------------------------------

// নোট: ফাংশনের ব্র্যাকেটের ভেতর যা থাকে তাকে প্যারামিটার বলে (যেমন: number), 
// আর ফাংশন কল করার সময় যা পাঠানো হয় তাকে আর্গুমেন্ট বলে (যেমন: 4) ।



function square(number) {
    // নোট: এই ফাংশনটি যেকোনো সংখ্যার বর্গ (Square) বের করে দেয়।
    console.log('Value of the number parameter', number);
    const borgo = number * number;
    console.log('square of the given number is :', borgo);
}
square(4); 
square(12);


function add(num1, num2) {
    // নোট: দুইটি সংখ্যা যোগ করার সিম্পল ফাংশন।
    const sum = num1 + num2;
    console.log('Sum of numbers:', sum);
}
add(5, 71);


function addAll(a, b, c, d, e) {
    // নোট: এখানে ৫টি প্যারামিটার নেওয়া হয়েছে। আর্গুমেন্ট ৫টি না দিলে undefined আসবে।
    const total = a + b + c + d + e;
    console.log('Values:', a, b, c, d, e);
    console.log('Total sum:', total);
}
addAll(3, 4, 6, 7, 8);


// ভিডিও ৫ ও ৬: রিটার্ন কিওয়ার্ড (Return & Recap)
// -------------------------------------------------------

// নোট: return ব্যবহার করলে ফাংশন তার ফলাফলটি বাইরে পাঠিয়ে দেয়, যা পরে ভেরিয়েবলে রাখা যায়।

function tenTimes(number) {
    // নোট: রেজাল্ট ক্যালকুলেট করে রিটার্ন করা হচ্ছে।
    const result = number * 10;
    return result;
}
const output = tenTimes(5);
console.log('Output of tenTimes:', output);


function isEven(number) {
    // নোট: যদি ভাগশেষ ০ হয় তবে true রিটার্ন করবে (জোড় সংখ্যা), নাহলে false (বিজোড়)।
    if (number % 2 === 0) {
        return true;
    } else {
        return false;
    }
}
console.log('Is 5 even?:', isEven(5)); 


// ভিডিও ৭: বিভিন্ন ধরণের প্যারামিটার (String, Boolean, Array)
// -------------------------------------------------------

function evenSizedStrings(str) {
    // নোট: স্ট্রিং এর লেংথ জোড় নাকি বিজোড় তা চেক করা হচ্ছে।
    const size = str.length;
    if (size % 2 === 0) {
        console.log(str, ': Even size');
        return true;
    } else {
        console.log(str, ': Odd size');
        return false;
    }
}
evenSizedStrings('Dhaka');


function doubleOrTriple(number, doDouble) {
    // নোট: এখানে doDouble একটি বুলিয়ান (true/false) প্যারামিটার।
    if (doDouble == true) {
        return number * 2;
    } else {
        return number * 3;
    }
}
console.log('Double of 5:', doubleOrTriple(5, true));


// ভিডিও ৮ ও ৯: অ্যারে অপারেশন (Array operation in function)
// -------------------------------------------------------

// নোট: লুপ ব্যবহার করে একটি অ্যারের সব সংখ্যার যোগফল বের করার পদ্ধতি।

function sumOffNumebers(numbers) {
    let sum = 0;
    for (const number of numbers) {
        // নোট: প্রতিটি সংখ্যাকে নিয়ে sum এর সাথে যোগ করা হচ্ছে।
        sum = sum + number;
    }
    return sum;
}
const nums = [54, 559, 69, 6989, 69, 6];
console.log('Sum of Array:', sumOffNumebers(nums));


// নোট: অ্যারের ভেতর থেকে শুধুমাত্র জোড় (Even) সংখ্যাগুলোর যোগফল বের করা।

function sumOfEven(numbers) {
    let sum = 0;
    for (const number of numbers) {
        // নোট: কন্ডিশন দিয়ে চেক করা হচ্ছে সংখ্যাটি জোড় কি না।
        if (number % 2 === 0) {
            sum = sum + number;
        }
    }
    return sum;
}
const arrayOfElement = [52, 95, 55, 95, 6, 6];
console.log('Sum of even numbers in array:', sumOfEven(arrayOfElement));
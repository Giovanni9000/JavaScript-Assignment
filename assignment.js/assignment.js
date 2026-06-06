// ========================
// Question 1: Switch & Ternary (15 marks)
// ========================
let score = 85; // you can change this to test different scores
let grade;

// Switch statement for grade
switch (true) {
  case (score >= 90 && score <= 100):
    grade = 'A';
    break;
  case (score >= 80 && score <= 89):
    grade = 'B';
    break;
  case (score >= 70 && score <= 79):
    grade = 'C';
    break;
  case (score >= 60 && score <= 69):
    grade = 'D';
    break;
  default:
    grade = 'F';
}

// Ternary operator for pass/fail
let passStatus = score >= 60 ? 'Passed' : 'Failed';
console.log(`Score: ${score}, Grade: ${grade}, Status: ${passStatus}`);

// ========================
// Question 2: Type Conversion & Truthy/Falsy (15 marks)
// ========================
let strNum = "25";
let convertedNum = Number(strNum);
console.log(`Converted "${strNum}" to number: ${convertedNum} (${typeof convertedNum})`);

let testValues = [0, "", "hello", null, undefined, NaN];
console.log("\nTruthy/Falsy Check:");
for (let i = 0; i < testValues.length; i++) {
  let val = testValues[i];
  if (val) {
    console.log(`${val} is TRUTHY`);
  } else {
    // need to handle NaN specially because NaN is falsy but not equal to itself
    if (typeof val === 'number' && isNaN(val)) {
      console.log(`NaN is FALSY`);
    } else {
      console.log(`${val} is FALSY`);
    }
  }
}

// ========================
// Question 3: Function & Logical Operators (20 marks)
// ========================
function greetingBot(name, isMorning) {
  // Using ternary operator (logical)
  return isMorning ? `Good morning, ${name}!` : `Hello, ${name}!`;
}

console.log("\n" + greetingBot('Alice', true));
console.log(greetingBot('Bob', false));
console.log(greetingBot('Charlie', true));
console.log(greetingBot('Diana', false));

// ========================
// Question 4: Object, Method, Destructuring (30 marks)
// ========================
const post = {
  username: '@tech_guru',
  caption: 'Just finished my JS assignment! 💻',
  likes: 42,
  comments: ['Nice work!', 'Keep it up', 'Awesome'],
  addLike: function() {
    this.likes++;
    console.log(`👍 Like added! Total likes: ${this.likes}`);
  }
};

// Destructuring
const { username, caption } = post;
console.log(`\nUsername: ${username}`);
console.log(`Caption: ${caption}`);
console.log(`Initial likes: ${post.likes}`);
post.addLike(); // 43
post.addLike(); // 44

// ========================
// Question 5: Spread, Loops, Pattern, Countdown (50 marks)
// ========================
// 5a. Merge arrays using spread operator
const arr1 = [1, 3, 5, 7, 9];
const arr2 = [2, 4, 6, 8, 10];
const merged = [...arr1, ...arr2];
console.log("\nMerged array:", merged);

// 5b. Print pattern using for loop (slightly off spacing on purpose)
console.log("\nPattern:");
let rows = 5;
for (let i = 1; i <= rows; i++) {
  let spaces = ' '.repeat(rows - i);
  let stars = '* '.repeat(i);
  // there's an extra space at the end but it's fine
  console.log(spaces + stars);
}

// Alternative pattern as described in assignment (pyramid)
console.log("\nCentered Pyramid:");
for (let i = 1; i <= rows; i++) {
  let spaces = ' '.repeat(rows - i);
  let stars = '* '.repeat(i);
  console.log(spaces + stars.trimEnd());
}

// 5c. Countdown using while loop
console.log("\nCountdown from 10 to 1:");
let count = 10;
while (count >= 1) {
  console.log(count);
  count--;
}
function sum(n) {
  if (typeof n !== "number" || n % 1 !== 0) {
    return "The value passed is not a number";
  }

  if (n < 0) {
    return "Please enter 0 or a positive number";
  }

  let total = 0;

  for (let i = 0; i <= n; i++) {
    total += i;
  }

  return total;
}

console.log(sum(5));
console.log(sum(10));
console.log(sum(0));
console.log(sum(2.5));
console.log(sum("5"));
console.log(sum(-3));


function factorial(num) {
  if (typeof num !== "number" || num % 1 !== 0 || num < 0) {
    console.log("Please enter 0 or a positive whole number");
    return;
  }

  let result = 1;

  for (let i = num; i > 1; i--) {
    result *= i;
  }

  console.log(result);
}

factorial(4);
factorial(5);
factorial(0);


function funkyMath(a, b, c, d) {
  if (arguments.length === 2) {
    return b - a;
  } else if (arguments.length === 3) {
    return a + b + c;
  } else if (arguments.length === 4) {
    return (a + b) / (c + d);
  } else {
    return "Please enter 2, 3 or 4 numbers";
  }
}

console.log(funkyMath(3, 10));
console.log(funkyMath(1, 2, 3));
console.log(funkyMath(8, 2, 3, 5));
console.log(funkyMath(1));


const numbers = [1, 2, 33, 45, 6, 44];
const oddNumbers = [];

for (let i = numbers.length - 1; i >= 0; i--) {
  if (numbers[i] % 2 !== 0) {
    oddNumbers.push(numbers[i]);
    numbers.splice(i, 1);
  }
}

oddNumbers.sort((a, b) => a - b);
numbers.sort((a, b) => a - b);

console.log("Odd numbers:", oddNumbers);
console.log("Even numbers:", numbers);


const me = {
  firstName: "YourFirstName",
  lastName: "YourLastName",
  age: 0,
  favouriteColour: "YourFavouriteColour",
  dreamCar: "YourDreamCar"
};

me.favouriteFood = "YourFavouriteFood";

delete me.age;

console.log(me);

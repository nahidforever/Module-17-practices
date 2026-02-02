// Take a number if the number is odd multiply it by 2 and return the result. If the number is even divide it by two and return the result

function EvenOdd(number) {
  if (number % 2 === 1) {
    const result = number * 2;
    return result;
  } else {
    const result = number / 2;
    return result;
  }
}

const result = EvenOdd(4);
console.log(result);

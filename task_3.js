// Write a function called make_avg() which will take an array of integers and the size of that array and return the average of those values.

function make_avg(arr, size) {
  sum = 0;

  for (i = 0; i < size; i++) {
    sum = sum + arr[i];
  }
  let avg = sum/size;
  return avg;
}

let numbers = [45, 53, 43, 34, 53, 54];
let result = make_avg(numbers, numbers.length);
console.log(result);

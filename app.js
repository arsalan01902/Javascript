let array = [10, 20, 50, 60, 39, 42];
let position = 2;
let newValue = 99;

for (let j = array.length - 1; j > 0; j--) {
  console.log(array[j]);
  if (j == position) {
    array[j] = newValue;
  }
}
console.log(array);

// let array = [10, 20, 99, 60, 39, 42];
// let position = 2;
// let newValue = 99;

//insert new value at index 2 using splice method

// array.splice(position, 0, newValue);
// console.log(array);

// for (let i = 0; i < array.length; i++) {
//   console.log(array[i]);
// }

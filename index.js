// ------maximum number------------
const numbers = [1,1,2,2,3,4,5,6,8,6,9,10,44,55,5]
function findMax(arr) {
  let max = arr[0];
  for (let num of arr) {
    if (num > max) {
      max = num;
    }
  }
  return max;
}
console.log("Problem :", findMax(numbers));

// ------evenNum---------
// ---------Sum--------
// --------remove duplicate-------
// --------Revers ------------
/**
 * Write a function that can return the smallest value of an array or the index of that value. The function's 2nd parameter will tell whether it should return the value or the index.

 * Assume the first parameter will always be an array filled with at least 1 number and no duplicates. Assume the second parameter will be a string holding one of two values: 'value' and 'index'.

 * @example: Some examples:
		([1,2,3,4,5], "value") should return 1
		([1,2,3,4,5], "index") should return 0
 * @param {number[]} arr 
 * @param {"value" | "index"} toReturn 
*/


function min(arr, toReturn) { 
	if(toReturn !== "value" && toReturn !== "index") return;

	const min = Math.min(...arr)
	const result = toReturn === "value" ? min : arr.findIndex(num => num === min)

	return result;
}
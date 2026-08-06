/**
 * I will give you an integer. Give me back a shape that is as long and wide as the integer. The    integer will be a whole number between 1 and 50.

 * @param {number} integer

 * @example:
	n = 3, so I expect a 3x3 square back just like below as a string:
	+++
	+++
	+++
*/

function generateShape(integer) {
	let resultString = ""

	for(let i = 0; i < integer; i++) {
		resultString += ("+").repeat(integer) + "\n";
	}

	return resultString.trim()
}

console.log(generateShape(5))
/**
 * Instructions
	Write a function that takes a single non-empty string of only lowercase and uppercase ascii letters (word) as its argument, and returns an ordered list containing the indices of all capital (uppercase) letters in the string.
 * @param {string} word

 * @example: (Input --> Output)
	"CodEWaRs" --> [0,3,4,6]
*/

var capitals = function (word) {
	const arrayOfUppercaseLettersIndex = [...word].reduce((result, letter, index) => {
		if(letter.toUpperCase() === letter) {
			result.push(index)
		}
		return result
	}, [])

	return arrayOfUppercaseLettersIndex
};
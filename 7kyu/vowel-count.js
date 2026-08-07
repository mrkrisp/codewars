/** 
  Return the number (count) of vowels in the given string.
	We will consider a, e, i, o, u as vowels for this Kata (but not y).
	The input string will only consist of lower case letters and/or spaces.

	@param {string} str
*/

function getCount(str) {
	const vowelsString = "aeiou"
	let countVowels = 0

	for(let symbol of str) {
		if(vowelsString.includes(symbol)) {
			countVowels++
		}
	}

  return countVowels;
}

console.log(getCount('abracadabra'))
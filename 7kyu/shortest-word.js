/**
 * Simple, given a string of words, return the length of the shortest word(s).
	 String will never be empty and you do not need to account for different data types.
 * @param {string} s 
*/

function findShort(s){
	const lengthArrayOfString = s.split(' ').map(word => word.length)
	

	return Math.min(...lengthArrayOfString)
}

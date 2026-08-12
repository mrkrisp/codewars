/**
 * Write a function that takes an integer num (num >= 0) and inserts dashes ('-') between each two odd digits in num.

 * @param {number} num 

 * @examples
		454793 ---> "4547-9-3"
		     0 ---> "0"
		     1 ---> "1"
		13579  ---> "1-3-5-7-9"
		86420 ---> "86420"
 
*/

function insertDash(num) {
	const arrOfNum = num.toString().split('') 

	for(let i = 0; i < arrOfNum.length; i++) {
		if(arrOfNum[i]%2!==0 && arrOfNum[i+1]%2>0) {
			arrOfNum[i] = arrOfNum[i] + '-'
		}
	}

	return arrOfNum.join('')
}
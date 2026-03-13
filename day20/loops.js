/*const arr = [3, 7, 12, 18, 20];

const result = arr
    .map(num => (num + 10) * 2)
    .filter(num => num >= 25);

console.log(result);*/

const numbers = [153, 370, 371, 506, 123, 300, 9474];

const armstrongNumbers = numbers.filter(num => {
    const str = num.toString();
    const power = str.length;
    let sum = 0;
    for (let digit of str) {
        sum += Math.pow(Number(digit), power);
    }
    return sum === num;
});

console.log(armstrongNumbers);  


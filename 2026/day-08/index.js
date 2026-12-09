import fs from 'fs';

const day = '08';
// const day = '08-test';

const input = fs.readFileSync(`../inputs/${day}.txt`, 'utf8');

const timeLabel = 'AOC 2026. day ' + day;

const inputArr = input.split('\n');

function part1() {
    let result = 0;

    const [seed, passwordStart, passwordLength] = parseInput(inputArr);

    result = getPassword(seed, +passwordStart, +passwordLength);

    console.log(result);
}

function getPassword(seed, passwordStart, passwordLength) {
    const maxLength = passwordStart + passwordLength;
    let tmpStr = seed;
    let index = 1;

    while (tmpStr.length < maxLength) {
        tmpStr = extend(tmpStr, index);
        index++;
    }

    return tmpStr.substring(passwordStart - 1, passwordStart - 1 + passwordLength);
}

function extend(tmpStr, index) {
    const addition = tmpStr.substring(index - 1, index - 1 + index);
    return tmpStr + addition.split('').reverse().join('');
}

function parseInput(arr) {

    return arr.map(item => {
       const [, value] = item.split(': ');

       return value;
    });
}

function part2() {

    let result = 0;

    const [seed, passwordStart, passwordLength] = parseInput(inputArr);
    const newPasswordStart = +passwordStart + 100000000000000;

    result = getPassword2(seed, newPasswordStart, +passwordLength);

    console.log(result);
}

// https://youtu.be/BAFzQ8mCjIg
function getPassword2(seed, passwordStart, passwordLength) {
    const maxLength = passwordStart + passwordLength;
    let result = '';

    for (let i = passwordStart; i < maxLength; i++) {
        result += getCharAt(seed, i - 1);
    }

    return result;
}

function getCharAt(seed, position) {
    const length = seed.length;
    let originalPosition = position;

    while (originalPosition >= length) {
        const q = originalPosition - length;
        const m = Math.floor(
            (Math.sqrt(8 * q  + 1) - 1) / 2
        );
        const k = q - Math.floor(m * (m + 1) / 2);
        originalPosition = 2 * m - k;
    }

    return seed[originalPosition];
}
console.time(timeLabel);
part1();
part2();
console.timeEnd(timeLabel);

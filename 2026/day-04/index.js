import fs from 'fs';

const day = '04';
// const day = '04-test';
// const day = '04-test2';

const input = fs.readFileSync(`../inputs/${day}.txt`, 'utf8');

const timeLabel = 'AOC 2026. day ' + day;

const inputArr = input.split('\n');

const possibleColors = ['r', 'o', 'y', 'g', 'b', 'v'];

function part1() {
    let result = 0;

    const barcodes = parseInput(inputArr);

    result = calculateBarcodes(barcodes);

    console.log(result);
}

function calculateBarcodes(barcodes) {
    let result = 0;

    for (const barcode of barcodes) {
        const shortestSequence = getShortestSequence3(barcode, '', 0, Infinity);
        result += shortestSequence;
    }

    return result;
}

function getShortestSequence3(barcode) {
    const result = Infinity;

    for (let i = 1; i < barcode.length; i++) {
        if (hasConflicts(barcode, i)) {
            continue;
        }

        return i;
    }

    return barcode.length;
}

function hasConflicts(barcode, i) {
    const firstGroup = barcode.substring(0, i).split('');
    const groupCount = Math.ceil(barcode.length / i);

    for (let j = i; j <= groupCount * i; j += i) {
        const group = barcode.substring(j, j + i);

        for (let k = 0; k < i; k++) {
            const firstGroupChar = firstGroup[k];
            const groupChar = group[k];

            if (groupChar === undefined) {
                continue
            }

            if (firstGroupChar === groupChar) {
                continue;
            }

            if (groupChar === '?') {
                continue;
            }

            if (firstGroupChar === '?') {
                firstGroup[k] = groupChar;
                continue;
            }

            if (firstGroupChar !== groupChar) {
                return true ;
            }
        }
    }

    return false;
}

function parseInput(arr) {
    return arr;//.map(item => item.split(''));
}

function part2() {

    let result = 0;

    const barcodes = parseInput2(inputArr);

    result = calculateBarcodes(barcodes);

    console.log(result);
}

function parseInput2(arr) {
    return [arr.join('')];
}


console.time(timeLabel);
part1();
part2();
console.timeEnd(timeLabel);
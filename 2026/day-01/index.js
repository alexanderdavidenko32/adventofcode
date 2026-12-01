import fs from 'fs';

const day = '01';
// const day = '01-test';

const input = fs.readFileSync(`../inputs/${day}.txt`, 'utf8');

const timeLabel = 'AOC 2026. day ' + day;

const inputArr = input.split('\n');


function part1() {
    let result = 0;

    const ids = parseInput(inputArr);

    result = multiply(ids, sortFnPart1);

    console.log(result);
}

function multiply(ids, sortFn) {
    const map = {};

    for (let i = 0; i < ids.length; i++) {
        const id = ids[i];

        if (map[id] === undefined) {
            map[id] = 0;
        }

        map[id] += 1;
    }

    const result = Object.entries(map);

    result.sort(sortFn);

    return +result[0][0] * +result[1][0] * +result[2][0];
}

function sortFnPart1(a, b) {
    return b[1] - a[1];
}

function sortFnPart2(a, b) {
    return a[1] - b[1];
}

function parseInput(arr) {
    const res = arr.map((el, i) => {
        return +el;
    });

    return res;
}
function part2() {
    let result = 0;

    const ids = parseInput(inputArr);

    result = multiply(ids, sortFnPart2);

    console.log(result);
}



console.time(timeLabel);
part1();
part2();
console.timeEnd(timeLabel);
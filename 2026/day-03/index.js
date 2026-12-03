import fs from 'fs';

const day = '03';
// const day = '03-test';

const input = fs.readFileSync(`../inputs/${day}.txt`, 'utf8');

const timeLabel = 'AOC 2026. day ' + day;

const inputArr = input.split('\n');


function part1() {
    let result = 0;

    const map = parseInput(inputArr);

    result = findSquares(map);

    console.log(result);
}

function findSquares(map) {
    let result = 0;

    for (let i = 0; i < map.length; i++) {
        const row = map[i];

        for (let j = 0; j < row.length; j++) {
            const cell = map[i][j];

            if (cell === '#') {
                result += getSquareCount(map, i, j);
            }
        }
    }

    return result;
}

function getSquareCount(map, i, j) {
    let result = 0;

    for (let k = j + 1; k < map.length; k++) {
        const cell = map[i][k];
        const squareSize = k - j;

        if (cell === '#') {
            if (map[i + squareSize]?.[j] === '#' && map[i + squareSize]?.[j + squareSize] === '#') {
                result++;
            }
        }
    }

    return result;
}

function parseInput(arr) {
    return arr.map(item => item.split(''));
}

function part2() {

    let result = 0;

    const map = parseInput(inputArr);

    result = findSquares2(map);

    console.log(result);
}

function findSquares2(map) {
    let result = 0;

    for (let i = 0; i < map.length; i++) {
        const row = map[i];

        for (let j = 0; j < row.length; j++) {
            const cell = map[i][j];

            if (cell === '#') {
                result += getSquareCount2(map, i, j);
            }
        }
    }

    return result;
}

function getSquareCount2(map, i, j) {
    let result = 0;

    for (let k = j + 1; k < map.length; k++) {
        const cell = map[i][k];
        const squareSize = k - j;

        if (cell === '#') {
            if (map[i + squareSize]?.[j] === '#' && map[i + squareSize]?.[j + squareSize] === '#') {
                result++;
            }
        }
    }

    result += getRotatedSquareCount(map, i, j);

    return result;
}

function getRotatedSquareCount(map, i, j) {
    let result = 0;

    for (let k = i + 1; k < map.length; k++) {
        for (let c = j + 1; c < map.length; c++) {
            const cell = map[k][c];

            const squareSizeX = k - i;
            const squareSizeY = c - j;

            if (cell === '#') {
                if (map[k + squareSizeY]?.[c - squareSizeX] === '#' && map[i + squareSizeY]?.[j - squareSizeX] === '#') {
                    result++;
                }
            }
        }
    }
    return result;
}
console.time(timeLabel);
part1();
part2();
console.timeEnd(timeLabel);
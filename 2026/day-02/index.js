import fs from 'fs';

const day = '02';
// const day = '02-test';

const input = fs.readFileSync(`../inputs/${day}.txt`, 'utf8');

const timeLabel = 'AOC 2026. day ' + day;

const inputArr = input.split('\n');


function part1() {
    let result = 0;

    const program = parseInput(inputArr);

    result = executeProgram(program);

    console.log(result);
}

function executeProgram(program) {
    const waypointMap = {
        r: 0,
        o: 1,
        y: 2,
        g: 3,
        b: 4,
        v: 5
    };

    let pointer = 0;
    let result = 0;

    for (let i = 0; i < program.length; i++) {
        const letter = program[i];

        const nextWaypointDistance = waypointMap[letter];

        if (pointer === nextWaypointDistance) {
            result += 6;

            continue;
        }

        if (nextWaypointDistance < pointer) {
            result += 6 - pointer + nextWaypointDistance;
            pointer = nextWaypointDistance;
        } else {
            result += nextWaypointDistance - pointer;
            pointer = nextWaypointDistance;
        }
    }

    return result;
}

function reArrange(program) {
    const waypointMap = {
        r: 6,
        o: 1,
        y: 2,
        g: 3,
        b: 4,
        v: 5
    };

    return program.toSorted((a, b) => {
        return waypointMap[b] - waypointMap[a];
    });
}

function parseInput(arr) {
    return arr[0].split('');
}

function part2() {

    let result = 0;

    const program = parseInput(inputArr);
    const reArrangedProgram = reArrange(program);

    result = executeProgram(reArrangedProgram);

    console.log(result);
}

console.time(timeLabel);
part1();
part2();
console.timeEnd(timeLabel);
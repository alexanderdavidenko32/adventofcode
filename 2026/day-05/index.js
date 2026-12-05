import fs from 'fs';

const day = '05';
// const day = '05-test';

const input = fs.readFileSync(`../inputs/${day}.txt`, 'utf8');

const timeLabel = 'AOC 2026. day ' + day;

const inputArr = input.split('\n');

function part1() {
    let result = 0;

    const buttons = parseInput(inputArr);

    const distinctNumbers = pressButtons(buttons,3, 0);

    result = getSum(distinctNumbers);

    console.log(result);
}

function getSum(distinctNumbers) {
    return [...distinctNumbers].reduce((prev, curr) => prev + curr, 0);
}

function pressButtons(buttons, times, currentValue, numbers = new Set()) {

    if (times < 1) {
        return 0;
    }

    for (let i = 0; i < buttons.length; i++) {
        const button = buttons[i];
        const value = clickButton(button, currentValue);

        numbers.add(value);

        pressButtons(buttons, times - 1, value, numbers);
    }

    return numbers;
}

function parseInput(arr) {
    return arr[0].split(' ').map(item => {
        let operation = '';
        let value = null;

        if (item === '[oct]') {
            operation = 'oct';
        }

        if (item === '[bksp]') {
            operation = 'bksp';
        }

        if (item.includes('->')) {
            operation = 'replace';
            value = [+item[1], +item[4]];
        }

        if (item.includes('/')) {
            operation = '/';
            value = + item[2];
        }

        if (item.includes('*')) {
            operation = '*';
            value = + item[2];
        }

        if (item.length === 3) {
            operation = 'enter';
            value = +item[1];
        }

        return {
            operation: operation,
            value: value,
            text: item
        }
    });
}

function clickButton(button, currentValue) {
    switch (button.operation) {
        case 'oct': {
            return +currentValue.toString(8);
        }
        case 'bksp': {
            if (currentValue.length === 1) {
                return 0;
            }

            const result = Math.floor(currentValue / 10);
            return result;
        }
        case 'replace': {
            return +currentValue.toString().replaceAll(button.value[0], button.value[1]);
        }
        case '/': {
            return Math.floor(currentValue / button.value);
        }
        case '*': {
            return currentValue * button.value;
        }
        case 'enter': {
            if (currentValue === 0) {
                return button.value;
            }
            return Number(`${currentValue}${button.value}`);
        }
    }
}

function part2() {
    let result = 0;

    const buttons = parseInput(inputArr);

    const distinctNumbers = pressButtons2(buttons, 0);

    result = getSum(distinctNumbers);

    console.log(result);
}

function pressButtons2(buttons, currentValue, numbers = new Set()) {

    for (let i = 0; i < buttons.length; i++) {
        const button = buttons[i];
        const value = clickButton2(button, currentValue);

        if (!numbers.has(value)) {
            numbers.add(value);

            pressButtons2(buttons, value, numbers);
        }
    }
    return numbers;
}

function clickButton2(button, currentValue) {
    switch (button.operation) {
        case 'oct': {
            const result = currentValue.toString(8);
            if (result.length > 4) {
                return currentValue
            }
            return +result;
        }
        case 'bksp': {
            if (currentValue.length === 1) {
                return 0;
            }

            return  Math.floor(currentValue / 10);
        }
        case 'replace': {
            return +currentValue.toString().replaceAll(button.value[0], button.value[1]);
        }
        case '/': {
            return Math.floor(currentValue / button.value);
        }
        case '*': {
            const result = currentValue * button.value;
            if (result.toString().length > 4) {
                return currentValue
            }
            return result;

        }
        case 'enter': {
            if (currentValue === 0) {
                return button.value;
            }
            if (currentValue.toString().length === 4) {
                return currentValue;
            }
            return Number(`${currentValue}${button.value}`);
        }
    }
}

console.time(timeLabel);
part1();
part2();
console.timeEnd(timeLabel);
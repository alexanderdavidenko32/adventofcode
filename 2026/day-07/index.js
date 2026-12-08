import fs from 'fs';

const day = '07';
// const day = '07-test';

const input = fs.readFileSync(`../inputs/${day}.txt`, 'utf8');

const timeLabel = 'AOC 2026. day ' + day;

const inputArr = input.split('\n');

function part1() {
    let result = 0;

    const points = parseInput(inputArr);

    result = findPointCoordinates(points, 'SHOVEL');

    console.log(result.join(','));
}

function findPointCoordinates(points, target) {
    const point = points[target];

    switch (point.direction) {

        case 'at':
            return point.coordinates;
        case 'between': {

            const [point1, point2] = point.references;
            const point1Coordinates = findPointCoordinates(points, point1) ;
            const point2Coordinates = findPointCoordinates(points, point2) ;
            return [(point1Coordinates[0] + point2Coordinates[0]) / 2, (point1Coordinates[1] + point2Coordinates[1]) / 2];
        }

        case 'from':
            const point1 = point.reference;
            const offset = point.offset;
            const point1Coordinates = findPointCoordinates(points, point1) ;

            return [point1Coordinates[0] + offset[0], point1Coordinates[1] + offset[1]];
    }
}

function parseInput(arr) {
    const result = {};

    arr.map(item => {
        const [point, where] = item.split(' is ');

        const pointObject = {
            point,
        }
        if (where.startsWith('at')) {
            const [at, xy] = where.split(' ');
            const [x, y] = xy.split(',');

            pointObject.direction = 'at';
            pointObject.coordinates = [+x, +y];
            result[point] = pointObject;

            return;
        }

        if (where.startsWith('between')) {
            const [between, point1, and, point2] = where.split(' ');
            pointObject.direction = 'between';
            pointObject.references = [point1, point2];
            result[point] = pointObject;

            return;
        }

        const [xy, from, point1] = where.split(' ');
        const [x, y] = xy.split(',');

        pointObject.direction = 'from';
        pointObject.reference = point1;
        pointObject.offset = [+x, +y];

        result[point] = pointObject;
    });

    return result;
}

function part2() {

    let result = 0;

    const [ids, instructions] = parseInput2(inputArr);

    result = findPointCoordinates2(ids, instructions, 'X');

    console.log(result);
}

function findPointCoordinates2(idsSet, instructions, target) {
    const ids = Array.from(idsSet).sort();
    const idDict = Object.fromEntries(ids.map((id, i) => [id, i]));

    const numInstr = instructions.length;
    const numIds = ids.length;

    const mX = createMatrix(numInstr, numIds + 1);
    const mY = createMatrix(numInstr, numIds + 1);

    instructions.forEach((instr, i) => {
        const idIndex = idDict[instr[0]];

        if (instr[1] === 'at') {
            const [_, __, [x, y]] = instr;
            mX[i][idIndex] = 1;
            mX[i][numIds] = x;
            mY[i][idIndex] = 1;
            mY[i][numIds] = y;
        } else if (instr[1] === 'from') {
            const [_, __, otherId, offset] = instr;

            const otherIndex = idDict[otherId];
            const [dx, dy] = offset;
            mX[i][idIndex] = 1;
            mX[i][otherIndex] = -1;
            mX[i][numIds] = dx;
            mY[i][idIndex] = 1;
            mY[i][otherIndex] = -1;
            mY[i][numIds] = dy;
        } else if (instr[1] === 'between') {
            const [_, __, other1, other2] = instr;
            const other1Index = idDict[other1];
            const other2Index = idDict[other2];
            mX[i][idIndex] = 2;
            mX[i][other1Index] = -1;
            mX[i][other2Index] = -1;
            mY[i][idIndex] = 2;
            mY[i][other1Index] = -1;
            mY[i][other2Index] = -1;
        }
    });

    const { matrix: rrefX, pivots: pivotX } = rref(mX);
    const { matrix: rrefY, pivots: pivotY } = rref(mY);

    const uniquePivots = new Set([JSON.stringify(pivotX), JSON.stringify(pivotY)]);
    if (uniquePivots.size !== 1) {
        throw new Error('Expected identical pivot columns for X and Y');
    }

    const pivotIndex = pivotX.indexOf(idDict[target]);
    const x = rrefX[pivotIndex][numIds].toString();
    const y = rrefY[pivotIndex][numIds].toString();

    return `${x},${y}`;
}

function createMatrix(width, height) {
    return Array.from({ length: width }).map((_, i) => Array.from({ length: height }).map((_, i) => 0));
}

class Fraction {
    constructor(num, den = 1n) {
        if (den === 0n) throw new Error('Division by zero');
        if (den < 0n) {
            num = -num;
            den = -den;
        }
        const common = Fraction.gcd(num < 0n ? -num : num, den);
        this.num = num / common;
        this.den = den / common;
    }

    static gcd(a, b) {
        while (b !== 0n) {
            const t = b;
            b = a % b;
            a = t;
        }
        return a;
    }

    add(other) {
        return new Fraction(this.num * other.den + other.num * this.den, this.den * other.den);
    }

    sub(other) {
        return new Fraction(this.num * other.den - other.num * this.den, this.den * other.den);
    }

    mul(other) {
        return new Fraction(this.num * other.num, this.den * other.den);
    }

    div(other) {
        return new Fraction(this.num * other.den, this.den * other.num);
    }

    isZero() {
        return this.num === 0n;
    }

    toString() {
        return this.den === 1n ? this.num.toString() : `${this.num}/${this.den}`;
    }
}

function rref(matrix) {
    const rows = matrix.length;
    const cols = matrix[0].length;
    const M = matrix.map(row => row.map(val => (val instanceof Fraction ? val : new Fraction(BigInt(val)))));
    const pivots = [];
    let r = 0;

    for (let c = 0; c < cols && r < rows; c++) {
        // Поиск ненулевого элемента в столбце
        let pivotRow = r;
        while (pivotRow < rows && M[pivotRow][c].isZero()) {
            pivotRow++;
        }
        if (pivotRow === rows) continue;

        // Перестановка строк
        [M[r], M[pivotRow]] = [M[pivotRow], M[r]];
        pivots.push(c);

        // Нормализация ведущей строки
        const pivotVal = M[r][c];
        for (let j = c; j < cols; j++) {
            M[r][j] = M[r][j].div(pivotVal);
        }

        // Зануление остальных элементов в столбце
        for (let i = 0; i < rows; i++) {
            if (i !== r && !M[i][c].isZero()) {
                const factor = M[i][c];
                for (let j = c; j < cols; j++) {
                    M[i][j] = M[i][j].sub(factor.mul(M[r][j]));
                }
            }
        }
        r++;
    }

    return { matrix: M, pivots };
}

function parseInput2(inputArr) {
    const result = {};

    const instructions = [];
    const ids = new Set();

    inputArr.map(item => {
        const [point, where] = item.split(' is ');

        const pointObject = {
            point,
        }
        if (where.startsWith('at')) {
            const [at, xy] = where.split(' ');
            const [x, y] = xy.split(',');

            instructions.push([point, 'at', [+x, +y]]);
            ids.add(point);
            return;
        }

        if (where.startsWith('between')) {
            const [between, point1, and, point2] = where.split(' ');

            instructions.push([point, 'between', point1, point2]);
            ids.add(point);
            ids.add(point1);
            ids.add(point2);

            return;
        }

        const [xy, from, point1] = where.split(' ');
        const [x, y] = xy.split(',');

        pointObject.reference = point1;
        pointObject.offset = [+x, +y];

        instructions.push([point, 'from', point1,[+x, +y]]);
        ids.add(point);
        ids.add(point1);
    });

    return [ids, instructions];
}

console.time(timeLabel);
part1();
part2();
console.timeEnd(timeLabel);
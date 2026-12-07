import fs from 'fs';

const day = '06';
// const day = '06-test';

const input = fs.readFileSync(`../inputs/${day}.txt`, 'utf8');

const timeLabel = 'AOC 2026. day ' + day;

const inputArr = input.split('\n');

function part1() {
    let result = 0;

    const nodes = parseInput(inputArr);

    result = findCenterNode(nodes);

    console.log(result);
}

function findCenterNode(nodes) {
    const nodesToRemove = new Set();

    for (const node in nodes) {
        if (nodes[node].size !== 4) {
            nodesToRemove.add(node);
        }
    }

    for (const node of [...nodesToRemove]) {
        delete nodes[node];
    }

    for (const node in nodes) {
        nodes[node] = nodes[node].difference(nodesToRemove);
    }

    if (Object.keys(nodes).length > 1) {
        return findCenterNode(nodes);
    }

    return Object.keys(nodes)[0];
}

function parseInput(arr) {
    const result = {};

    arr.map(item => {
        const [node1, nodes] = item.split('-');
        result[node1] = result[node1] ? result[node1] : new Set();

        nodes.split(',').forEach(targetNode => {
            result[node1].add(targetNode);

            result[targetNode] = result[targetNode] ? result[targetNode] : new Set();

            result[targetNode].add(node1);
        })
    });

    return result;
}

function part2() {
    let result = 0;
    const referenceCoordinates = {
        1: [47, 30],
        2: [29, 59],
        3: [56, 35]
    };
    // const referenceCoordinates = {
    //     1: [11, 20],
    //     2: [10, 22],
    //     3: [12, 20]
    // }

    const graph = parseInput2(inputArr);

    // result = findNode(graph, '7', referenceCoordinates);
    result = findNode(graph, '2026', referenceCoordinates);

    console.log(result);
}

function parseInput2(arr) {
    const result = {};

    arr.map(item => {
        const [node1, nodes] = item.split('-');
        if (!result[node1]) {
            result[node1] = {
                id: node1,
                edges: new Set(),
                distances: []
            }
        }

        nodes.split(',').forEach(targetNode => {
            result[node1].edges.add(targetNode);

            if (!result[targetNode]) {
                result[targetNode] = {
                    id: targetNode,
                    edges: new Set(),
                    distances: []
                }
            }

            result[targetNode].edges.add(node1);
        })
    });

    return result;
}

function findNode(graph, id, referenceCoordinates) {
    let result = [];

    const corners = findCorners(graph);

    for (let i = 0; i < corners.length; i++) {
        for (let j = 0; j < corners.length; j++) {
            if (i === j) {
                continue;
            }

            const firstCorner = corners[i];
            const secondCorner = corners[j];

            const distancesFirstCorner = bfs(graph, firstCorner);
            const distancesSecondCorner = bfs(graph, secondCorner);

            const maxWidth = distancesFirstCorner[secondCorner];

            const position = {};

            for (const node in graph) {
                const d0 = distancesFirstCorner[node];
                const d1 = distancesSecondCorner[node];

                const x = Math.floor((d0 - d1 + maxWidth) / 2);
                const y = Math.floor((d0 + d1 - maxWidth) / 2);

                position[node] = [x, y];
            }

            if (referenceCoordinates[1][0] - position[1][0] === referenceCoordinates[2][0] - position[2][0] && referenceCoordinates[2][0] - position[2][0] === referenceCoordinates[3][0] - position[3][0]) {
                if (referenceCoordinates[1][1] - position[1][1] === referenceCoordinates[2][1] - position[2][1] && referenceCoordinates[2][1] - position[2][1] === referenceCoordinates[3][1] - position[3][1]) {
                    const offsetX = referenceCoordinates[1][0] - position[1][0];
                    const offsetY = referenceCoordinates[1][1] - position[1][1];

                    result.push(position[id][0] + offsetX);
                    result.push(position[id][1] + offsetY);
                }
            }
        }
    }

    return result.join(',');
}

function findCorners(graph) {
    const result = [];

    for (const node in graph) {
        if (graph[node].edges.size === 2) {
            result.push(node);
        }
    }

    return result;
}

function bfs(graph, start, distanceIndex) {
    const nodes = [
        graph[start],
    ];

    const distances = {
        [start]: 0,
    }

    const checked = new Set();
    checked.add(start);

    while (nodes.length) {
        const node = nodes.shift();
        const distance = distances[node.id];


        for (const currentNode of [...node.edges]) {
            if (checked.has(currentNode)) {
                continue;
            }
            nodes.push(graph[currentNode]);
            distances[currentNode] = distance + 1;
            checked.add(currentNode);
        }

    }

    return distances;
}

console.time(timeLabel);
part1();
part2();
console.timeEnd(timeLabel);
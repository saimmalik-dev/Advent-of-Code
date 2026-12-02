const fs = require("fs");

const input = fs.readFileSync("input.txt", "utf8");
const ids = input.trim().split(/\r?\n/);
function solve(ids) {
    // 1. Parse input
    // 2. Count frequencies using Map
    // 3. Find three most frequent IDs
    // 4. Multiply their IDs


    let map = new Map()
    for (let id of ids) {
        let num = Number(id);

        if (map.has(num)) {
            map.set(num, map.get(num) + 1);
        } else {
            map.set(num, 1);
        }
    }

    // console.log("map", map)
    let arr = [...map];

    arr = arr.sort((a, b) => a[1] - b[1]);
    console.log(arr);
    console.log("res", arr[0][0] * arr[1][0] * arr[2][0]);

    return arr[0][0] * arr[1][0] * arr[2][0]
}

solve(ids)
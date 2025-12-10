import { readFileSync } from "fs";
import "path";
import { cwd } from "process";

var data = readFileSync(cwd() + "/01/input.txt", "utf8").split("\n");

function solutionOne() {
    var pos = 50;
    var ticks = 0;

    for (let line of data) {
        let direction = line.charAt(0);
        let steps = parseInt(line.slice(1));

        if (direction === "R") {
            pos = (pos + steps) % 100;
        } else if (direction === "L") {
            pos = (pos - steps) % 100;
            if (pos < 0) pos += 100;
        }

        if (pos === 0) {
            ticks++;
        }
    }

    return ticks;
}

function solutionTwo() {
    var pos = 50;
    var ticks = 0;

    for (let line of data) {
        let direction = line.charAt(0);
        let steps = parseInt(line.slice(1));

        if (direction === "R") {
            for (let i = 0; i < steps; i++) {
                pos = (pos + 1) % 100;
                if (pos === 0) {
                    ticks++;
                }
            }
        } else if (direction === "L") {
            for (let i = 0; i < steps; i++) {
                pos = (pos - 1) % 100;
                if (pos < 0) pos += 100;
                if (pos === 0) {
                    ticks++;
                }
            }
        }
    }

    return ticks;
}

console.log("Solution part 1: " + solutionOne());
console.log("Solution part 2: " + solutionTwo());
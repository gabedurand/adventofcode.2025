const fs = require("fs");

const input = fs.readFileSync("day1.txt", "utf-8");

let pointer = 50;
let code = 0;

input.split(/\r?\n/).forEach((line) => {
  if (line) {
  console.log(line)
    const direction = line[0]
    const number = Number(line.slice(1));

    console.log('direction',direction)
    console.log('number',number)

if(direction == 'L') {
      pointer = (pointer - number) % 100
    } else {
      pointer = (pointer + number) % 100
    }

    if(pointer == 0) {
      code++
    }

  }
})

console.log(code)

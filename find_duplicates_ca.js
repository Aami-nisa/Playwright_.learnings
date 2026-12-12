
let numbers = [10, 20, 30, 20, 40, 10, 50];

numbers.sort((a, b) => a - b);

console.log("Sorted Array:", numbers);

let foundDuplicate = false;
let lastPrintedDuplicate;

for (let i = 0; i < numbers.length - 1; i++) {

    if (numbers[i] === numbers[i + 1]) {

        foundDuplicate = true;

        if (numbers[i] !== lastPrintedDuplicate) {

            console.log("Duplicate:", numbers[i]);

            lastPrintedDuplicate = numbers[i];
        }
    }
}

if (foundDuplicate === false) {
    console.log("No duplicate elements");
}

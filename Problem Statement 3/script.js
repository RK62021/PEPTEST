function processArray(arr) {
    return arr.map((num,index) => {
        if (index % 2 === 0) {
           arr[index] = num * num;
        }
    });
}

const input = [2, 3, 4, 5, 6];
const output = processArray(input);
document.getElementById("result").innerHTML = `Processed Array: [${input}]`;


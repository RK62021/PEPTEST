const resultDiv = document.getElementById("result");

resultDiv.innerHTML = `
    <h2>Original Code:</h2>
    <pre>
console.log(a);
console.log(b);
var a = 10;
let b = 20;
function test() {
  console.log(c);
  var c = 30;
}
test();
    </pre>
    
    <h2>1. Predicted Output:</h2>
    <p>console.log(a): undefined</p>
    <p>console.log(b): ReferenceError</p>
    <p>console.log(c): undefined</p>
    
    <h2>2. Explanation:</h2>
    <p><strong>Why 'a' prints undefined:</strong> var is hoisted and initialized with undefined.</p>
    <p><strong>Why 'b' throws an error:</strong> let is hoisted but in Temporal Dead Zone until declaration.</p>
    <p><strong>Why 'c' is undefined:</strong> var inside function is hoisted to function top.</p>
    
    <h2>3. Line that causes error:</h2>
    <p>Line 2: console.log(b);</p>
    
    <h2>4. Fixed Code:</h2>
    <pre>
var a = 10;
let b = 20;
console.log(a);
console.log(b);
function test() {
  var c = 30;
  console.log(c);
}
test();
    </pre>
`;

var a = 10;
let b = 20;
console.log("a:", a);
console.log("b:", b);

function test() {
    var c = 30;
    console.log("c:", c);
}
test();


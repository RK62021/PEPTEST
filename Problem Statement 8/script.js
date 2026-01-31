const resultDiv = document.getElementById("result");

resultDiv.innerHTML = `
    <h2>Code:</h2>
    <pre>
sayHello();
function sayHello() {
  console.log("Hello");
}
sayHi();
var sayHi = function () {
  console.log("Hi");
};
    </pre>
    
    <h2>Predicted Output:</h2>
    <p>sayHello(): "Hello" (works)</p>
    <p>sayHi(): TypeError (sayHi is not a function)</p>
    
    <h2>Explanation:</h2>
    <p><strong>Function Declaration:</strong> Fully hoisted, can be called before declaration.</p>
    <p><strong>Function Expression:</strong> Only variable is hoisted as undefined, cannot be called before assignment.</p>
`;

sayHello();
function sayHello() {
    console.log("Hello");
}

try {
    sayHi();
} catch (error) {
    console.error("Error:", error.message);
}

var sayHi = function () {
    console.log("Hi");
};

sayHi();


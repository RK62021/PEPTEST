function createCounter() {
    let count = 0;
    return {
        increment: function() {
            count++;
            return count;
        },
        getValue: function() {
            return count;
        },
        reset: function() {
            count = 0;
            return count;
        }
    };
}

const counter = createCounter();

function incrementCounter() {
    const newValue = counter.increment();
    document.getElementById("counter-display").textContent = newValue;
}

function resetCounter() {
    const newValue = counter.reset();
    document.getElementById("counter-display").textContent = newValue;
}


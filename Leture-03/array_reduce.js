const numbers = [13,14,15]

const sum = 
numbers.reduce((accumulator,
    currentValue) => {
        return accumulator +
    currentValue
});

console.log("sum:",sum);
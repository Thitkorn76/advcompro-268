const name = ['Justin', 'Sarah', 'Christopher'];
const numbers = [1, 2, 3, 4];

for (let i = 0; i < name.length; i++) {
    console.log(name[i]);
}


name.forEach(person => {
    console.log(person);
});

numbers.forEach(myFunction);

function myFunction(value) {
    console.log(value);
}

numbers.forEach(value => console.log(value));

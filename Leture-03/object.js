const book = {
    title: "1984",
    author: "George Orwell",
    isAvailable: "true",

    CheckOut: function() {
        this.isAvailable = false;

    },

    checkIn: function() {
        this.isAvailable = true;
    }
};

console.log(book.isAvailable);
book.CheckOut();
console.log(book.isAvailable);
book.checkIn();
console.log(book.isAvailable);
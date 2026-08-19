import { COST } from './constants.js';
export class bookshop {
    book = [];
    totalbooks = 10;
    constructor() { }
    addBooks(Book) {
        if (this.book.length < this.totalbooks) {
            this.book.push(Book);
            return `Successfully added ${Book.name_of_books} books`;
        }
        else {
            return `Cannot add more books. Maximum limit of ${this.totalbooks} reached`;
        }
    }
    getBooks() {
        return [...this.book];
    }
    getBookCost(name) {
        const book1 = this.book.find(item => item.name_of_books === name);
        if (!book1) {
            throw new Error(`book '${name}' not found`);
        }
        return book1.cost_of_book + COST;
    }
}

import {NO_OF_BOOKS, COST} from './constants.js';
import type {books} from './books.js';

export class bookshop{
    private book:books[]=[];
    private totalbooks:number=10;
    constructor(){}
    public addBooks(Book:books):string{
        if(this.book.length<this.totalbooks){
            this.book.push(Book);
            return `Successfully added ${Book.name_of_books} books`;
        }
        else{
            return `Cannot add more books. Maximum limit of ${this.totalbooks} reached`;
        }
    }
    public getBooks(): books[]{
        return[...this.book];
    }
    public getBookCost(name: String): number {
        const book1 = this.book.find(item => item.name_of_books === name);
        if (!book1) {
            throw new Error(`book '${name}' not found`);
        }
        return book1.cost_of_book+COST;
    }
}

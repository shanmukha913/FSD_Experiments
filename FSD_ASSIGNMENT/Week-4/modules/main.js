import { bookshop } from './bookshop.js';
const Bookshop = new bookshop();
Bookshop.addBooks({ name_of_books: 'Comic', type_of_books: ['The Dark Knight Returns', 'The Amazing Spider-Man', 'Watchmen'], cost_of_book: 100 });
Bookshop.addBooks({ name_of_books: 'Anime', type_of_books: ['Spy x Family', 'Death Note', 'Chainsaw Man'], cost_of_book: 120 });
Bookshop.addBooks({ name_of_books: 'Motivational', type_of_books: ['Atomic Habits', ' Can Hurt Me', 'Think and Grow Rich'], cost_of_book: 110 });
console.log(Bookshop.getBooks());
console.log('Motivational Book Cost :' + Bookshop.getBookCost('Motivational'));

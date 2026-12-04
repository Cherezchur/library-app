import type Book from '../interfaces/book.intreface';

abstract class BookRepository {
    abstract createBook(book: Book): void;
    abstract getBook(id: number): Book | null;
    abstract getBooks(): Book[];
    abstract updateBook(id: number, updatedBook: Book): void;
    abstract deleteBook(id: number): void;
}
import { useState } from "react";
import BookCard from "./BookCard";
import DeliveryOptions from "./DeliveryOptions";
import GiftSection from "./GiftSection";
import OrderSummary from "./OrderSummary";

const initialBooks = [
    { id: 1, title: "Дюна", author: "Фрэнк Герберт", price: 900, qty: 0, type: "paper", cover: "soft" },
    { id: 2, title: "Мастер и Маргарита", author: "Михаил Булгаков", price: 400, qty: 0, type: "ebook" },
    { id: 3, title: "Атомные привычки", author: "Джеймс Клир", price: 650, qty: 0, type: "paper", cover: "soft" }
];

const pickup = { type: "pickup", point: "Ленина, 10" };
const initialOrder = { books: initialBooks, delivery: pickup, isGift: false, giftNote: "" };

export default function BookOrder() {
    const [order, setOrder] = useState(initialOrder);
    const [sent, setSent] = useState(false);
    const { books, delivery, isGift, giftNote } = order;

    function changeOrder(patch) {
        setOrder({ ...order, ...patch });
        setSent(false);
    }

    function changeBook(id, patch) {
        const updated = books.map(book => {
            if (book.id === id) {
                return { ...book, ...patch };
            }
            return book;
        });
        changeOrder({ books: updated });
    }

    function submitOrder(event) {
        event.preventDefault();
        setSent(true);
    }

    let booksCount = 0;
    let total = 0;
    for (const book of books) {
        const extra = book.type === "paper" && book.cover === "hard" ? 200 : 0;
        booksCount += book.qty;
        total += book.qty * (book.price + extra);
    }
    if (delivery.type === "courier" && delivery.giftWrap) {
        total += 100;
    }

    return (
        <section>
            <h2>Заказ книг</h2>
            <form onSubmit={submitOrder}>
                <div className="books">
                    {books.map(book => (
                        <BookCard key={book.id} book={book} onChange={patch => changeBook(book.id, patch)} />
                    ))}
                </div>
                <DeliveryOptions delivery={delivery} onChange={patch => changeOrder({ delivery: patch })} />
                <GiftSection isGift={isGift} giftNote={giftNote} onChange={changeOrder} />
                <OrderSummary booksCount={booksCount} total={total} />
                <button disabled={!booksCount}>Оформить заказ</button>
                <button type="button" onClick={() => changeOrder(initialOrder)}>Сбросить</button>
            </form>
            {sent && <pre>{JSON.stringify({ ...order, books: books.filter(book => book.qty > 0), total }, null, 2)}</pre>}
        </section>
    );
}

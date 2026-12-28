export default function OrderSummary({ booksCount, total }) {
    return <p><strong>Книг: {booksCount} · Итого: {total} ₽</strong></p>;
}

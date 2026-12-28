export default function BookCard({ book, onChange }) {
    function changeType(event) {
        const type = event.target.value;
        onChange({ type, cover: type === "paper" ? "soft" : undefined });
    }

    return (
        <article>
            <h3>{book.title}</h3>
            {book.author} · {book.price} ₽
            <label>
                Формат
                <select value={book.type} onChange={changeType}>
                    <option value="paper">Бумажная</option>
                    <option value="ebook">Электронная</option>
                </select>
            </label>
            {book.type === "paper" && (
                <label>
                    Обложка
                    <select value={book.cover} onChange={event => onChange({ cover: event.target.value })}>
                        <option value="soft">Мягкая</option>
                        <option value="hard">Твёрдая (+200 ₽)</option>
                    </select>
                </label>
            )}
            <div className="quantity">
                <button type="button" disabled={!book.qty} onClick={() => onChange({ qty: book.qty - 1 })}>−</button>
                {book.qty}
                <button type="button" onClick={() => onChange({ qty: book.qty + 1 })}>+</button>
            </div>
        </article>
    );
}

import { useRef, useState } from "react";
import CardList from "./CardList";
import { filterCards } from "../cards";

export default function CardsUncontrolled() {
    const [query, setQuery] = useState("");
    const inputRef = useRef(null);

    function clearSearch() {
        setQuery("");
        inputRef.current.value = "";
        inputRef.current.focus();
    }

    return (
        <section>
            <h2>Планеты · неконтролируемое поле</h2>
            <input ref={inputRef} placeholder="Поиск по карточкам"
                onChange={event => setQuery(event.target.value)} />
            <button onClick={clearSearch}>Очистить</button>
            <CardList cards={filterCards(query)} />
        </section>
    );
}

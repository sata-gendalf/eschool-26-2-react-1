import { useEffect, useState } from "react";
import QuoteCard from "./QuoteCard";
import CategorySelect from "./CategorySelect";

export default function Quotes() {
    const [quote, setQuote] = useState(null);
    const [category, setCategory] = useState("");
    const [status, setStatus] = useState("loading");
    const [requestId, setRequestId] = useState(0);

    function getQuote(value) {
        setCategory(value);
        setRequestId(id => id + 1);
        setStatus("loading");
    }

    useEffect(() => {
        const controller = new AbortController();
        let url = requestId === 0 ? "/api/quoteoftheday" : "/api/randomquotes";
        if (category) {
            url += "?categories=" + category;
        }

        async function loadQuote() {
            try {
                const response = await fetch(url, { signal: controller.signal });
                if (!response.ok) {
                    throw new Error("Ошибка запроса");
                }

                const data = await response.json();
                if (!data[0]?.quote) {
                    throw new Error("Нет цитаты");
                }
                if (!controller.signal.aborted) {
                    setQuote(data[0]);
                    setStatus("ready");
                }
            } catch (error) {
                if (error.name !== "AbortError" && !controller.signal.aborted) {
                    setStatus("error");
                }
            }
        }

        loadQuote();
        return () => controller.abort();
    }, [category, requestId]);

    return (
        <section>
            <h2>Цитаты</h2>
            <CategorySelect value={category} onChange={getQuote} />
            <button onClick={() => getQuote("")}>Получить случайную цитату</button>
            {status === "loading" && <p>Загрузка...</p>}
            {status === "error" && <p>Не удалось загрузить цитату. Проверь подключение и ключ API Ninjas.</p>}
            {status === "ready" && <QuoteCard quote={quote} />}
        </section>
    );
}

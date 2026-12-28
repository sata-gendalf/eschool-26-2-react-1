export default function QuoteCard({ quote }) {
    return (
        <blockquote>
            <p>{quote.quote}</p>
            <cite>{quote.author}</cite>
        </blockquote>
    );
}

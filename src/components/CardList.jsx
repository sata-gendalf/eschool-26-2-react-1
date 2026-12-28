import Card from "./Card";

export default function CardList({ cards }) {
    if (!cards.length) {
        return <p>Ничего не найдено</p>;
    }

    return (
        <div className="cards">
            {cards.map(card => (
                <Card key={card.id} title={card.title} description={card.description} color={card.color} />
            ))}
        </div>
    );
}

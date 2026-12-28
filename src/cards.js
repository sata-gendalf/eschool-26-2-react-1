const initialCards = [
    { id: 1, title: "Меркурий", description: "Ближе всех к Солнцу.", color: "sand" },
    { id: 2, title: "Венера", description: "Вращается в обратную сторону.", color: "rose" },
    { id: 3, title: "Земля", description: "У неё один спутник.", color: "blue" },
    { id: 4, title: "Марс", description: "На нём есть вулкан Олимп.", color: "red" },
    { id: 5, title: "Юпитер", description: "Самая большая планета.", color: "cream" },
    { id: 6, title: "Сатурн", description: "Кольца состоят в основном из льда.", color: "mint" },
    { id: 7, title: "Уран", description: "Вращается почти на боку.", color: "blue" },
    { id: 8, title: "Нептун", description: "Самая далёкая от Солнца планета.", color: "mint" }
];

export function filterCards(query) {
    const text = query.toLowerCase();
    return initialCards.filter(card =>
        card.title.toLowerCase().includes(text) || card.description.toLowerCase().includes(text)
    );
}

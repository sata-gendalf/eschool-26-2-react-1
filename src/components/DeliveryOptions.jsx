const points = ["Ленина, 10", "Мира, 5", "Луначарского, 12"];

export default function DeliveryOptions({ delivery, onChange }) {
    function changeDelivery(event) {
        if (event.target.value === "pickup") {
            onChange({ type: "pickup", point: points[0] });
        } else {
            onChange({ type: "courier", address: "", giftWrap: false });
        }
    }

    return (
        <>
            <label>
                Получение
                <select value={delivery.type} onChange={changeDelivery}>
                    <option value="pickup">Самовывоз</option>
                    <option value="courier">Курьер</option>
                </select>
            </label>
            {delivery.type === "pickup" ? (
                <label>
                    Пункт выдачи
                    <select value={delivery.point} onChange={event => onChange({ ...delivery, point: event.target.value })}>
                        {points.map(point => <option key={point}>{point}</option>)}
                    </select>
                </label>
            ) : (
                <>
                    <label>
                        Адрес
                        <input value={delivery.address} onChange={event => onChange({ ...delivery, address: event.target.value })} />
                    </label>
                    <label>
                        <input type="checkbox" checked={delivery.giftWrap}
                            onChange={event => onChange({ ...delivery, giftWrap: event.target.checked })} />
                        Подарочная упаковка (+100 ₽)
                    </label>
                </>
            )}
        </>
    );
}

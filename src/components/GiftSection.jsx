export default function GiftSection({ isGift, giftNote, onChange }) {
    return (
        <>
            <label>
                <input type="checkbox" checked={isGift}
                    onChange={event => onChange({ isGift: event.target.checked, giftNote: "" })} />
                Это подарок
            </label>
            {isGift && (
                <label>
                    Подпись на открытке
                    <input value={giftNote} onChange={event => onChange({ giftNote: event.target.value })} />
                </label>
            )}
        </>
    );
}

export default function Card({ title, description, color, children }) {
    return (
        <article className={color}>
            {children}
            <h3>{title}</h3>
            {description}
        </article>
    );
}

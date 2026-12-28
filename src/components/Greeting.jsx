export default function Greeting({ name, changed }) {
    if (changed) {
        return <h2>Привет, у тебя поменялось имя, теперь ты {name}!</h2>;
    }

    return <h2>Привет, {name}!</h2>;
}

import Header from "./components/Header";
import Container from "./components/Container";
import BookOrder from "./components/BookOrder";
import CardsControlled from "./components/CardsControlled";
import CardsUncontrolled from "./components/CardsUncontrolled";
import Timer from "./components/Timer";
import Quotes from "./components/Quotes";

export default function App() {
    return (
        <main>
            <Header />
            <Container />
            <BookOrder />
            <CardsControlled />
            <CardsUncontrolled />
            <Timer />
            <Quotes />
        </main>
    );
}

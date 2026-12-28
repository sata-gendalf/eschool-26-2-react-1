import Card from "./Card";
import { useState } from "react";
import Greeting from "./Greeting";
import NameChangeButton from "./NameChangeButton";

const names = ["Илья", "Аня", "Кирилл", "Саша", "Даша"];

function randomName(previous) {
    const options = names.filter(name => name !== previous);
    return options[Math.floor(Math.random() * options.length)];
}

export default function Container() {
    const [name, setName] = useState(randomName);
    const [changed, setChanged] = useState(false);

    function changeName() {
        setName(randomName(name));
        setChanged(true);
    }

    return (
        <section>
            <Greeting name={name} changed={changed} />
            <NameChangeButton onNameChange={changeName} />
            <div className="cards">
                <Card title="Меркурий" description="Ближе всех к Солнцу." color="sand"><small>№ 1</small></Card>
                <Card title="Венера" description="Вращается в обратную сторону." color="rose" />
                <Card title="Земля" description="У неё один спутник." color="blue"><small>№ 3</small></Card>
                <Card title="Марс" description="На нём есть вулкан Олимп." color="red" />
                <Card title="Юпитер" description="Самая большая планета." color="cream"><small>№ 5</small></Card>
                <Card title="Сатурн" description="Кольца состоят в основном из льда." color="mint" />
            </div>
        </section>
    );
}

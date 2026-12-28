export default function TimerControls({ isRunning, onToggle, onBack, onForward }) {
    return (
        <>
            <button onClick={onToggle}>{isRunning ? "Стоп" : "Старт"}</button>
            <button onClick={onBack}>−5 сек</button>
            <button onClick={onForward}>+5 сек</button>
        </>
    );
}

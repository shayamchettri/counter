import Button from "./Button";

interface CounterProps {
  count: number;
  handleDecrement: () => void;
  handleIncrement: () => void;
}

export default function Counter({
  count,
  handleDecrement,
  handleIncrement,
}: CounterProps) {
  return (
    <div className="counter">
      <p className="counter-value">Count: {count} </p>
      <div className="Buttons">
        <Button className="button_decrement" handlerFunction={handleDecrement} isDisabled={count === 0}>
          Decrement
        </Button>
        <Button handlerFunction={handleIncrement}>Increment</Button>
      </div>
    </div>
  );
}

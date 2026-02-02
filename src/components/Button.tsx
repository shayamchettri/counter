interface ButtonProps {
  children: React.ReactNode;
  handlerFunction: () => void;
  isDisabled?: boolean;
  className?: string;
}

export default function Button({
  children,
  handlerFunction,
  isDisabled,
  className,
}: ButtonProps) {
  return (
    <button
      className={`button ${className || ""}`}
      onClick={handlerFunction}
      disabled={isDisabled}
    >
      {children}
    </button>
  );
}

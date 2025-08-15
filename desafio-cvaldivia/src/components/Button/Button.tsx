import { ButtonProps } from "../../types/button";

const Button = ({size, background, color, border, text}: ButtonProps) => {
  return (
    <button className={`btn-${size} bg-${background} text-${color} ${ border && 'btn-border'}`}>
      {text}
    </button>
  );
}

export default Button;